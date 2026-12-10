# -*- coding: utf-8 -*-
"""AX 사례집 v4 빌더 파이프라인 (H13)

01_AX사례집_마스터원고_v1.md 한 파일이 원천이다.
  1) 원고 파싱 → data/casebook.json
  2) figma-plugin/code.js 의 <<DATA:BEGIN>>~<<DATA:END>> 블록 재생성
  3) 마스터 원고 .docx 출력 (Google Docs 업로드용)
  4) 하네스 루브릭 4종 자동 채점 → reports/harness_round.json / .md

사용:  python -I tools/build.py [--round N]
외부 패키지 없이 표준 라이브러리만 쓴다.
"""
import json, re, sys, zipfile, datetime
from pathlib import Path
from xml.sax.saxutils import escape

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent                      # builder_v4
PROJ = ROOT.parent                      # AX사례집v3_H13_빌더_1P_261210
MD = PROJ / "01_AX사례집_마스터원고_v1.md"
DOCX = PROJ / "01_AX사례집_마스터원고_v1.docx"
CODE = ROOT / "figma-plugin" / "code.js"
DATA = ROOT / "data" / "casebook.json"
REPORTS = ROOT / "reports"
LAYOUT = REPORTS / "layout_report.json"   # preview/index.html 실행 결과(사람이 저장)

SEC_OF = {**{n: "01" for n in range(1, 8)}, **{n: "02" for n in range(8, 19)},
          **{n: "03" for n in range(19, 22)}, **{n: "04" for n in range(22, 25)},
          **{n: "05" for n in range(25, 32)}}
TIER_OF = {}
for t, nos in {
    "리더·핵심인재": [7, 12, 18],
    "직무 실무자": [1, 2, 3, 4, 5, 13, 14, 16, 21, 22, 23, 24],
    "전사 임직원": [6, 8, 9, 10, 11, 15, 17, 19, 25, 26, 28, 29, 30, 31],
    "입문·예비 인력": [20, 27],
}.items():
    for n in nos:
        TIER_OF[n] = t

ENV_BUCKETS = ["MS 365 Copilot 사내 환경", "목적별 멀티 LLM", "사내망 배포",
               "범용 생성형 AI (ChatGPT 등)", "데이터·오피스 툴", "강의·워크숍형"]


# ───────────────────────── 1. 파싱 ─────────────────────────
def parse(md_text):
    lines = md_text.split("\n")
    sections, cases, envs = [], [], []
    cur_sec = cur_case = None
    block = None            # 현재 굵은 머리말 블록 이름
    mode = None             # 'secintro' | 'requests' | 'envtable'
    for raw in lines:
        line = raw.rstrip()
        m = re.match(r"^## (0\d) (.+)$", line)
        if m:
            cur_sec = {"code": m.group(1), "name": m.group(2).strip(), "intro": [], "requests": []}
            sections.append(cur_sec); cur_case = None; mode = "secintro"; continue
        if line.startswith("## "):
            cur_sec = None; cur_case = None
            mode = "envtable" if "툴 환경으로 찾기" in line else None
            continue
        m = re.match(r"^### CASE (\d+) \| (.+)$", line)
        if m:
            no = int(m.group(1))
            cur_case = {"no": no, "name": m.group(2).strip(), "sec": cur_sec["code"] if cur_sec else None,
                        "table": {}, "curriculum": [], "outputs": [], "problem": "", "ask": "",
                        "comment": "", "reviewRaw": "", "courseTitle": ""}
            cases.append(cur_case); block = None; mode = None; continue
        if mode == "envtable":
            cells = [c.strip() for c in line.strip().strip("|").split("|")] if line.startswith("|") else None
            if cells and len(cells) == 3 and cells[0] not in ("툴 환경",) and not set(cells[0]) <= set("-"):
                envs.append({"env": cells[0], "who": cells[1], "mdCases": cells[2]})
            continue
        if cur_case is None and cur_sec is not None:
            if line == "**자주 받은 의뢰**":
                mode = "requests"; continue
            if mode == "secintro" and line and not line.startswith("---"):
                cur_sec["intro"].append(line)
            elif mode == "requests" and line.startswith("- "):
                a, _, b = line[2:].partition(" — ")
                cur_sec["requests"].append([a.strip(), b.strip()])
            continue
        if cur_case is None:
            continue
        c = cur_case
        m = re.match(r"^\*\*한 문장:\*\* (.+)$", line)
        if m:
            c["leadRaw"] = m.group(1).strip(); continue
        m = re.match(r"^\*\*헤드라인:\*\* (.+)$", line)
        if m:
            c["headline"] = m.group(1).strip(); continue
        if line.startswith("|"):
            cells = [x.strip() for x in line.strip().strip("|").split("|")]
            if len(cells) == 2 and cells[0] not in ("항목",) and not set(cells[0]) <= set("-"):
                c["table"][cells[0]] = cells[1]
            continue
        m = re.match(r"^\*\*(.+?)\*\*$", line)
        if m:
            head = m.group(1)
            if head.startswith("배운 것"):
                block = "curriculum"; c["courseTitle"] = head.partition("—")[2].strip()
            else:
                block = {"AS-IS 현장 문제": "problem", "요청 사항": "ask", "만든 것": "outputs",
                         "ABLEARN 코멘트": "comment", "수강생 후기": "reviewRaw"}.get(head)
            continue
        if not line or line.startswith("---"):
            continue
        if block in ("curriculum", "outputs"):
            m = re.match(r"^\d+\. (.+)$", line)
            if m:
                c[block].append(m.group(1).strip())
        elif block:
            c[block] = (c[block] + " " + line).strip()
    return sections, cases, envs


def norm_tools(s):
    out = []
    s = s.replace("직책자 과정:", "").replace("후속 과정:", "")
    for tok in re.split(r"[,/]", s):
        tok = tok.strip()
        if not tok or "툴 미사용" in tok:
            continue
        if "GPTs" in tok:
            out += ["ChatGPT", "GPTs"]; continue
        base = re.sub(r"\s*\(.*?\)", "", tok).strip()
        if base.startswith("ChatGPT"):
            base = "ChatGPT"
        elif "Copilot" in base:
            base = "Copilot"
        elif base.startswith("Excel"):
            base = "Excel"
        elif base.startswith("Bing"):
            base = "Bing"
        out.append(base)
    seen, res = set(), []
    for t in out:
        if t not in seen:
            seen.add(t); res.append(t)
    return res


def env_buckets(env):
    b = []
    if env.startswith("MS 365 Copilot"): b.append(ENV_BUCKETS[0])
    if "멀티 LLM" in env: b.append(ENV_BUCKETS[1])
    if env.startswith("사내망"): b.append(ENV_BUCKETS[2])
    if env.startswith("데이터·"): b.append(ENV_BUCKETS[4])
    if env.startswith("강의·워크숍형"): b.insert(0, ENV_BUCKETS[5])
    if not b: b.append(ENV_BUCKETS[3])
    return b


def size_short(size):
    nums = [int(x) for x in re.findall(r"(\d+)\s*여?\s*명", size)]
    if not nums:
        return ""
    s = str(max(nums)) + "명"
    m = re.search(r"(\d+)회", size)
    return s + (" · " + m.group(1) + "회" if m else "")


def enrich(sections, cases, envs):
    for c in cases:
        t = c["table"]
        lr = c.get("leadRaw", "")
        m = re.match(r"^\*\*(.+?)\*\*(.*)$", lr)
        c["leadTools"] = m.group(1) if m else ""
        c["lead"] = (m.group(1) + m.group(2)) if m else lr
        c["company"] = t.get("기업", "")
        c["target"] = t.get("대상", "")
        c["size"] = t.get("규모", "")
        c["tools"] = t.get("사용 툴", "")
        envfull = t.get("툴 환경", "")
        c["env"], _, c["envDetail"] = [x.strip() for x in envfull.partition(" — ")]
        c["metric"] = t.get("성과", "")
        rv = c["reviewRaw"]
        mq = re.match(r'^"(.+?)"', rv)
        c["reviewIsQuote"] = bool(mq)
        c["review"] = mq.group(1) if mq else rv
        c["toolList"] = norm_tools(c["tools"])
        c["envBuckets"] = env_buckets(c["env"])
        c["tier"] = TIER_OF.get(c["no"], "")
        short_t = re.sub(r"\s*\(.*?\)", "", c["target"]).split("→")[0].strip()
        ss = size_short(c["size"])
        c["tocTarget"] = short_t + (" · " + ss if ss else "")
        if "후속 과정:" in c["tools"]:
            fol = norm_tools(c["tools"].split("후속 과정:")[1])
            c["toolsShort"] = "강의형 → 후속 " + ", ".join(fol[:2]) + " 외 " + str(len(fol) - 2) + "종"
        else:
            c["toolsShort"] = re.sub(r"\s*\(.*?\)", "", c["tools"])
    env_out = []
    for e in envs:
        names = [c["name"] for c in cases if e["env"] in c["envBuckets"]]
        env_out.append({"env": e["env"], "who": e["who"], "cases": names, "mdCases": e["mdCases"]})
    return env_out


# ───────────────────────── 2. code.js 데이터 블록 ─────────────────────────
def js_data(sections, cases, envs):
    S = [{"code": s["code"], "name": s["name"], "intro1": s["intro"][0] if s["intro"] else "",
          "intro2": " ".join(s["intro"][1:]), "requests": s["requests"]} for s in sections]
    keys = ["no", "sec", "name", "headline", "lead", "leadTools", "company", "target", "size", "tocTarget",
            "tools", "toolsShort", "env", "envDetail", "problem", "ask", "courseTitle", "curriculum",
            "outputs", "metric", "comment", "review", "reviewIsQuote"]
    Cs = [{k: c[k] for k in keys} for c in cases]
    tpc = {c["name"]: c["toolList"] for c in cases}
    tiers = {}
    for t in ["전사 임직원", "직무 실무자", "리더·핵심인재", "입문·예비 인력"]:
        tiers[t] = [c["name"] for c in cases if c["tier"] == t]
    E = [{"env": e["env"], "who": e["who"], "cases": e["cases"]} for e in envs]
    contact = {"tel": "T. 02-589-2021", "mail": "E. edu@ablearn.kr",
               "addr": "서울시 마포구 성암로 330 DMC 첨단산업센터 B동 314~315",
               "slogan": "AI가 쉬워진다, 디지털 프리스쿨 에이블런"}
    dump = lambda o: json.dumps(o, ensure_ascii=False, indent=1)
    return "\n".join([
        "const SECTIONS = " + dump(S) + ";",
        "const CASES = " + dump(Cs) + ";",
        "const TOOL_PER_CASE = " + dump(tpc) + ";",
        "const TIERS = " + dump(tiers) + ";",
        "const ENVS = " + dump(E) + ";",
        "const CONTACT = " + dump(contact) + ";",
    ])


def inject(block):
    src = CODE.read_text(encoding="utf-8")
    a = src.index("// <<DATA:BEGIN>>")
    a_end = src.index("\n", a) + 1
    b = src.index("// <<DATA:END>>")
    CODE.write_text(src[:a_end] + block + "\n" + src[b:], encoding="utf-8", newline="\n")


# ───────────────────────── 3. docx ─────────────────────────
W = 'xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"'

def runs(text, bold_all=False, size=None):
    out = []
    for i, part in enumerate(re.split(r"\*\*", text)):
        if not part:
            continue
        b = bold_all or (i % 2 == 1)
        rpr = ("<w:b/>" if b else "") + (f'<w:sz w:val="{size}"/>' if size else "")
        out.append(f'<w:r><w:rPr>{rpr}</w:rPr><w:t xml:space="preserve">{escape(part)}</w:t></w:r>')
    return "".join(out)

def para(text, style=None, bold=False, num=None):
    ppr = f'<w:pStyle w:val="{style}"/>' if style else ""
    if num:
        ppr += '<w:ind w:left="360" w:hanging="360"/>'
        text = num + " " + text
    return f"<w:p><w:pPr>{ppr}</w:pPr>{runs(text, bold)}</w:p>"

def table_xml(rows):
    ncol = max(len(r) for r in rows)
    width = 9000 // ncol
    x = ['<w:tbl><w:tblPr><w:tblStyle w:val="TableGrid"/><w:tblW w:w="9000" w:type="dxa"/>'
         '<w:tblBorders>' + "".join(f'<w:{s} w:val="single" w:sz="4" w:color="BFC5CF"/>' for s in
                                    ["top", "left", "bottom", "right", "insideH", "insideV"]) +
         '</w:tblBorders></w:tblPr><w:tblGrid>' + f'<w:gridCol w:w="{width}"/>' * ncol + '</w:tblGrid>']
    for ri, r in enumerate(rows):
        x.append("<w:tr>")
        for ci in range(ncol):
            cell = r[ci] if ci < len(r) else ""
            shade = '<w:shd w:val="clear" w:color="auto" w:fill="F3F4F6"/>' if ri == 0 or ci == 0 else ""
            x.append(f'<w:tc><w:tcPr><w:tcW w:w="{width}" w:type="dxa"/>{shade}</w:tcPr>'
                     f'{para(cell, bold=(ri == 0))}</w:tc>')
        x.append("</w:tr>")
    x.append("</w:tbl>")
    return "".join(x)

def write_docx(md_text, path):
    body, tbl = [], []
    def flush():
        if tbl:
            body.append(table_xml(tbl)); body.append(para("")); tbl.clear()
    for line in md_text.split("\n"):
        s = line.rstrip()
        if s.startswith("|"):
            cells = [c.strip() for c in s.strip().strip("|").split("|")]
            if not all(set(c) <= set("-: ") for c in cells):
                tbl.append(cells)
            continue
        flush()
        if not s:
            continue
        if s == "---":
            body.append('<w:p><w:pPr><w:pBdr><w:bottom w:val="single" w:sz="6" w:color="BFC5CF"/></w:pBdr></w:pPr></w:p>')
        elif s.startswith("### "):
            body.append(para(s[4:], "Heading3"))
        elif s.startswith("## "):
            body.append(para(s[3:], "Heading2"))
        elif s.startswith("# "):
            body.append(para(s[2:], "Title"))
        elif s.startswith("- "):
            body.append(para(s[2:], num="•"))
        elif re.match(r"^\d+\. ", s):
            n, _, rest = s.partition(" ")
            body.append(para(rest, num=n))
        else:
            body.append(para(s))
    flush()
    doc = (f'<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:document {W}><w:body>' + "".join(body) +
           '<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1134" w:right="1134" w:bottom="1134" '
           'w:left="1134" w:header="567" w:footer="567" w:gutter="0"/></w:sectPr></w:body></w:document>')
    font = '<w:rFonts w:ascii="Malgun Gothic" w:hAnsi="Malgun Gothic" w:eastAsia="Malgun Gothic" w:cs="Malgun Gothic"/>'
    def st(sid, name, sz, bold, color="1A1D24", before=0, after=80):
        return (f'<w:style w:type="paragraph" w:styleId="{sid}"><w:name w:val="{name}"/><w:basedOn w:val="Normal"/>'
                f'<w:pPr><w:keepNext/><w:spacing w:before="{before}" w:after="{after}"/></w:pPr>'
                f'<w:rPr>{"<w:b/>" if bold else ""}<w:color w:val="{color}"/><w:sz w:val="{sz}"/></w:rPr></w:style>')
    styles = (f'<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:styles {W}>'
              f'<w:docDefaults><w:rPrDefault><w:rPr>{font}<w:sz w:val="20"/><w:lang w:eastAsia="ko-KR"/></w:rPr></w:rPrDefault>'
              '<w:pPrDefault><w:pPr><w:spacing w:after="60" w:line="300" w:lineRule="auto"/></w:pPr></w:pPrDefault></w:docDefaults>'
              '<w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/></w:style>'
              + st("Title", "Title", 36, True, before=0, after=200)
              + st("Heading2", "heading 2", 28, True, "2346C8", before=360, after=120)
              + st("Heading3", "heading 3", 24, True, before=280, after=100)
              + '<w:style w:type="table" w:styleId="TableGrid"><w:name w:val="Table Grid"/>'
                '<w:tblPr><w:tblCellMar><w:left w:w="100" w:type="dxa"/><w:right w:w="100" w:type="dxa"/></w:tblCellMar></w:tblPr></w:style>'
              + '</w:styles>')
    ct = ('<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
          '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">'
          '<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>'
          '<Default Extension="xml" ContentType="application/xml"/>'
          '<Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>'
          '<Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/>'
          '</Types>')
    rels = ('<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
            '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'
            '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>'
            '</Relationships>')
    drels = ('<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
             '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'
             '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>'
             '</Relationships>')
    with zipfile.ZipFile(path, "w", zipfile.ZIP_DEFLATED) as z:
        z.writestr("[Content_Types].xml", ct)
        z.writestr("_rels/.rels", rels)
        z.writestr("word/_rels/document.xml.rels", drels)
        z.writestr("word/document.xml", doc)
        z.writestr("word/styles.xml", styles)


# ───────────────────────── 4. 하네스 루브릭 ─────────────────────────
HARD = ["역량 강화", "역량강화", "효율성 증대", "기반 의사결정", "의 연결고리", "생태계", "인프라 내재화", "내재화",
        "패러다임", "전략적 지원", "극대화", "시너지", "혁신적", "획기적", "제고", "도모", "선도적"]
SOFT = ["다양한", "체계적", "유기적", "효과적", "효율적", "최적화", "고도화", "활용도", "를 통해", "을 통해",
        "에 대한", "혁신", "실무 역량", "경쟁력", "가속", "선도", "니즈", "전반"]
TYPO = ["일정 혐의", "둘 활용"]
FLAG = re.compile(r"\[(확인 필요|내용 교체|툴명)")
PAIN = re.compile(r"던|못|막|없|쫓기|묶여|차이|걱정|따로|손으로|매번|매일|새로|감에|만 보던|오래|낯선")
COMPLETE = re.compile(r"비전공|몰라도|낯선|처음|써 본 적 없|개발을 몰라|혼자 끝|끝까지|완주")
STOP = set("그리고 하는 있는 위한 대한 에서 으로 까지 부터 하기 만들기 이해 실습 활용 기초 과정 직접 바로".split())


JOSA = re.compile(r"(으로|에서|까지|부터|과|와|을|를|이|가|은|는|의|로|에|도|만)$")


def toks(s):
    out = set()
    for w in re.findall(r"[가-힣A-Za-z]{2,}", s):
        w = JOSA.sub("", w) if len(w) > 2 else w      # 조사 떼고 비교 ('포토샵과' = '포토샵')
        if len(w) >= 2 and w not in STOP:
            out.add(w)
    return out


def prose_of(md_text):
    """후기(고객 원문 인용)·표 구분선은 문체 검사에서 뺀다."""
    out, skip = [], False
    for line in md_text.split("\n"):
        if line.strip() == "**수강생 후기**":
            skip = True; continue
        if skip:
            if line.strip():
                skip = False
            continue
        out.append(line)
    return "\n".join(out)


def score(md_text, sections, cases, envs, code_src, layout):
    defects = {1: [], 2: [], 3: [], 4: []}
    pen = {1: 0.0, 2: 0.0, 3: 0.0, 4: 0.0}
    def hit(k, p, msg):
        pen[k] += p; defects[k].append(msg)

    # R1 페인포인트 중심
    for c in cases:
        tag = f"CASE {c['no']:02d} {c['name']}"
        h = c.get("headline", "")
        if not h: hit(1, 5, f"{tag}: 헤드라인 없음")
        else:
            if len(h) > 62: hit(1, 1, f"{tag}: 헤드라인 {len(h)}자(62자 초과, 3초 안에 안 읽힘)")
            if not PAIN.search(h.split(",")[0].split("—")[0]): hit(1, 1.5, f"{tag}: 헤드라인 앞부분에 AS-IS 병목 신호 없음")
            if not h.endswith("습니다"): hit(1, 0.5, f"{tag}: 헤드라인이 TO-BE 결과 서술로 끝나지 않음")
        if len(c["problem"]) < 40: hit(1, 3, f"{tag}: AS-IS 현장 문제가 너무 짧음")
        ctx = toks(c["problem"] + " " + c["ask"] + " " + " ".join(c["curriculum"]))
        for o in c["outputs"]:
            if not (toks(o) & ctx): hit(1, 1, f"{tag}: 산출물 '{o}'이 문제·커리큘럼과 연결 안 됨")
        if not (toks(c["problem"]) & toks(" ".join(c["curriculum"]) + " " + c["ask"])):
            hit(1, 1.5, f"{tag}: AS-IS 문제와 커리큘럼 공통 키워드 없음")

    # R2 정합성·MECE
    names = [c["name"] for c in cases]
    if len(set(names)) != len(names): hit(2, 10, "기업 중복")
    if [c["no"] for c in cases] != list(range(1, len(cases) + 1)): hit(2, 5, "CASE 번호 불연속")
    for c in cases:
        if c["sec"] != SEC_OF.get(c["no"]): hit(2, 3, f"CASE {c['no']} 섹션 배치 불일치")
        for key in ("company", "target", "size", "tools", "env", "lead", "headline", "courseTitle"):
            if not c.get(key): hit(2, 2, f"CASE {c['no']} {c['name']}: '{key}' 비어 있음")
        for n in re.findall(r"(\d+)\s*여?\s*명", c.get("lead", "")):
            if n not in c["size"]: hit(2, 2, f"CASE {c['no']} {c['name']}: 한 문장 인원 {n}명이 규모 칸과 다름")
        if c["comment"] and len(toks(c["comment"]) & toks(c["problem"])) / max(1, len(toks(c["comment"]))) > 0.6:
            hit(2, 1, f"CASE {c['no']} {c['name']}: 코멘트가 AS-IS 문단을 반복")
    for s in sections:
        sec_names = {c["name"] for c in cases if c["sec"] == s["code"]}
        seen = []
        for _, who in s["requests"]:
            for nm in [x.strip() for x in who.split("·")]:
                full = next((n for n in sec_names if n.startswith(nm) or nm in n), None)
                if not full: hit(2, 2, f"{s['code']} 자주 받은 의뢰에 이 섹션에 없는 기업 '{nm}'")
                elif full in seen: hit(2, 1, f"{s['code']} 자주 받은 의뢰에 '{nm}' 중복")
                else: seen.append(full)
    m = re.search(r"\| (\d+)개 기업·기관", md_text)
    if not m or int(m.group(1)) != len(cases): hit(2, 3, "앞단 사례 수 표기와 실제 사례 수 불일치")
    tool_total = len({t for c in cases for t in c["toolList"]})
    m = re.search(r"실무 AI·데이터 툴 ([^|]+?) \|", md_text)
    if not m or m.group(1).strip() != f"{tool_total}종":
        hit(2, 3, f"앞단 툴 종수 표기 '{m.group(1).strip() if m else '없음'}' ≠ 집계 {tool_total}종")
    for e in envs:
        strip = lambda s: re.sub(r"\s*\(.*?\)", "", s).strip()   # '(후속)'·'(UNIST)' 같은 괄호 표기는 양쪽 모두 떼고 비교
        md_names = {strip(x) for x in e["mdCases"].split("·")}
        calc = {strip(x) for x in e["cases"]}
        if "외 다수" in e["mdCases"] or md_names != calc:
            hit(2, 2, f"툴 환경 표 '{e['env']}' 사례 목록이 사례별 '툴 환경' 칸 집계와 다름")
    for bad in ["01 진단", "운영 플로우", "진단 —", "설계 —", "교육 설계 4단계", "AX 실행 프레임"]:
        if bad in md_text or bad in code_src: hit(2, 5, f"회의록 리젝 항목 잔존: '{bad}'(운영 4단계)")
    if "업계 1위" in md_text or "업계 1위" in code_src: hit(2, 5, "근거 없는 '업계 1위' 잔존")
    for old in ["신세계", "인지그룹", "흥아해운", "세이브 더 칠드런", "예금보험공사", "한국마사회", "에스알", "영풍"]:
        if old in md_text or old in code_src: hit(2, 3, f"교체된 기업명 '{old}' 잔존")

    # R3 탈 AI 문체·가독성
    prose = prose_of(md_text)
    for w in HARD:
        n = prose.count(w)
        if n: hit(3, 4 * n, f"금지어 '{w}' {n}회")
    soft_total = 0
    for w in SOFT:
        n = prose.count(w)
        if n: soft_total += n; defects[3].append(f"주의어 '{w}' {n}회")
    pen[3] += min(12, soft_total * 0.5)
    for w in TYPO:
        if w in md_text: hit(3, 5, f"오타 '{w}'")
    nflag = len(FLAG.findall(md_text)) + len(FLAG.findall(code_src.split("// <<DATA:END>>")[0]))
    if nflag: hit(3, 5 * nflag, f"내부 검수 태그 {nflag}건")
    long_s = [s for ln in prose.split("\n") if not ln.lstrip().startswith("|")
              for s in re.split(r"(?<=[다요])\.\s+", ln) if len(s.strip()) > 95]
    if long_s: hit(3, min(10, 0.5 * len(long_s)), f"95자 넘는 문장 {len(long_s)}개: " + " / ".join(s.strip()[:30] + "…" for s in long_s[:6]))
    if layout is None:
        hit(3, 3, "레이아웃 검사 결과 없음(preview 미실행)")
    else:
        ov, ol = layout.get("overflow", 0), layout.get("overlap", 0)
        if ov: hit(3, 2 * ov, f"레이아웃 넘침 {ov}건")
        if ol: hit(3, 1 * ol, f"텍스트 겹침 {ol}건")
        if layout.get("errors"): hit(3, 10, f"빌드 오류 {layout['errors']}")

    # R4 KDT/B2B 카피
    lead_re = re.compile(r"^\*\*[^*]+\*\*(으로|로) .+에게 .+ 가르친 교육$")
    for c in cases:
        tag = f"CASE {c['no']:02d} {c['name']}"
        if not lead_re.match(c.get("leadRaw", "")): hit(4, 1.5, f"{tag}: 한 문장 포맷 이탈")
        h = c.get("headline", "")
        if not ("," in h or "—" in h): hit(4, 1, f"{tag}: 헤드라인이 AS-IS→TO-BE 대비 구조가 아님")
        if not re.search(r"\d", c["size"]): defects[4].append(f"{tag}: 규모 수치 없음(근거 부족, 정보로만 기록)")
        if len(c["comment"]) > 170: hit(4, 0.5, f"{tag}: 코멘트 {len(c['comment'])}자 — 한 호흡에 안 읽힘")
    with_size = sum(1 for c in cases if re.search(r"\d", c["size"]))
    if with_size / len(cases) < 0.85: hit(4, 5, f"규모 수치 표기율 {with_size}/{len(cases)}")
    comp = sum(1 for c in cases if COMPLETE.search(c.get("headline", "") + c["comment"] + c["problem"]))
    if comp < 6: hit(4, 3, f"비전공자 완주·현업 즉시 적용 소구 사례 {comp}건(6건 미만)")
    if "## 에이블런 제안" not in md_text or "02-589-2021" not in md_text: hit(4, 5, "CTA·연락처 없음")
    if "## 툴 환경으로 찾기" not in md_text: hit(4, 3, "보안 환경 소구 페이지 없음")
    metrics = sum(1 for c in cases if c["metric"])

    scores = {k: max(0, round(100 - pen[k], 1)) for k in pen}
    return scores, defects, {"tool_total": tool_total, "with_size": with_size, "metrics": metrics,
                             "complete_cues": comp}


# ───────────────────────── main ─────────────────────────
def main():
    rnd = sys.argv[sys.argv.index("--round") + 1] if "--round" in sys.argv else "x"
    md_text = MD.read_text(encoding="utf-8")
    sections, cases, envs = parse(md_text)
    envs = enrich(sections, cases, envs)
    DATA.write_text(json.dumps({"sections": sections, "cases": cases, "envs": envs}, ensure_ascii=False, indent=1),
                    encoding="utf-8")
    inject(js_data(sections, cases, envs))
    write_docx(md_text, DOCX)
    layout = json.loads(LAYOUT.read_text(encoding="utf-8")) if LAYOUT.exists() else None
    # 주석(변경 이력 설명)은 검사하지 않고, 실제 지면에 찍히는 코드·문자열만 본다
    code_src = "\n".join(re.sub(r"\s//\s.*$", "", l) for l in CODE.read_text(encoding="utf-8").split("\n")
                         if not l.lstrip().startswith("//"))
    scores, defects, stats = score(md_text, sections, cases, envs, code_src, layout)
    REPORTS.mkdir(exist_ok=True)
    rep = {"round": rnd, "at": datetime.datetime.now().isoformat(timespec="seconds"), "cases": len(cases),
           "sections": len(sections), "scores": scores, "stats": stats, "layout": layout,
           "defects": {str(k): v for k, v in defects.items()}}
    (REPORTS / f"harness_round{rnd}.json").write_text(json.dumps(rep, ensure_ascii=False, indent=1), encoding="utf-8")
    names = {1: "페인포인트 중심", 2: "정합성·MECE", 3: "탈AI 문체·가독성", 4: "KDT/B2B 카피"}
    print(f"[round {rnd}] cases={len(cases)} sections={len(sections)} tools={stats['tool_total']} "
          f"size={stats['with_size']}/{len(cases)} metrics={stats['metrics']} complete={stats['complete_cues']}")
    for k in range(1, 5):
        print(f"  R{k} {names[k]}: {scores[k]}  (결함 {len(defects[k])})")
        for d in defects[k][:40]:
            print("     -", d)


if __name__ == "__main__":
    main()
