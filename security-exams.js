// 정보보안 시험 데이터
// EXAMS[과목id] = [{ name, note, qs:[문제...] }]
// 문제 type: (없음)=객관식(opts, answer=정답 index) / short=단답(answer=허용 답 목록, show)
//           blanks=빈칸 여러 개(blanks:[{label, answer:[...]}], show) / essay=서술·도식(직접 채점)
// no=원래 문제 번호, ref=출처, extra=문제 아래 표/그림(HTML), exp=해설(HTML)

// DES S-Box 표 (여러 시험에서 공통 사용)
const SBOX_HTML = `<div class="scroll"><table class="xt sbox"><tr><th></th>${[...Array(16).keys()].map(c => `<th>${c}</th>`).join("")}</tr>
${[[14,4,13,1,2,15,11,8,3,10,6,12,5,9,0,7],[0,15,7,4,14,2,13,1,10,6,12,11,9,5,3,8],[4,1,14,8,13,6,2,11,15,12,9,7,3,10,5,0],[15,12,8,2,4,9,1,7,5,11,3,14,10,0,6,13]]
  .map((r, k) => `<tr><th>${k}</th>${r.map(v => `<td>${v}</td>`).join("")}</tr>`).join("")}</table></div>
<div class="cap">&lt;DES의 S-Box&gt;</div>`;

const EXAMS = {
  security: [
    {
      name: "2023년 중간",
      note: "수시고사 기출 · 범위: 3장 42쪽~6장 (기말에도 나올 수 있음)",
      sheet: [1, 4, 5, 2, 3, 6].map(n => `sheets/sec-2023-mid-${n}.jpg`),
      sheetNote: "2023 2학기 수시고사(월·화) 원본 사진 · 사진을 누르면 크게 보기",
      qs: [
        {
          no: "1", ref: "3장 · p.44", type: "short",
          q: "스니핑 공격의 원리는 OSI 2, 3계층의 필터링을 해제하는 이더넷 어댑터의 모드로 인한 것이다. 이 모드의 이름을 영어로 적으시오. (2점)",
          answer: ["promiscuous mode", "promiscuous"], show: "Promiscuous mode",
          exp: `랜 카드는 원래 자기 MAC·IP가 아닌 패킷은 버리지만, <b>프러미스큐어스(Promiscuous) 모드</b>로 바꾸면
2·3계층 필터링이 해제되어 남의 패킷도 모두 받음 → 스니핑 가능.`
        },
        {
          no: "2", ref: "3장 · p.62", type: "short",
          q: "윈도우즈와 유닉스는 URL에 대한 IP를 확인할 때 처음부터 DNS Query를 보내는 것이 아니며, 처음 시스템 메모리의 정보를 확인하고 그 다음은 ( ① )파일에 등록된 정보를 확인한다. ①에 해당하는 단어를 적으시오. (2점)",
          answer: ["hosts", "hosts파일", "hosts 파일"], show: "hosts",
          exp: `IP 확인 순서: <b>시스템 메모리(DNS 캐시)</b> → <b>hosts 파일</b> → DNS 서버에 Query.
그래서 hosts 파일을 조작하면 DNS 스푸핑과 비슷한 효과를 낼 수 있음.`
        },
        {
          no: "3", ref: "3장 · p.51", type: "essay",
          q: "길동의 컴퓨터의 IP주소는 '203.128.24.40'이며 MAC주소가 'AA-BB-CC-A1-B1-C1'이다. 이때, ARP 스푸핑에 대한 대응책으로 ARP 테이블이 변경되지 않도록 하려고 한다. 이 방법을 적으시오. (2점)",
          exp: `<b>정답: <code>arp -s 203.128.24.40 AA-BB-CC-A1-B1-C1</code></b> (MAC 주소 정적 고정)<br>
<code>arp -s [IP] [MAC]</code>으로 ARP 테이블에 정적(static) 항목을 등록하면 ARP 스푸핑 패킷이 와도 바뀌지 않음.`
        },
        {
          no: "4", ref: "PPT 밖", type: "blanks",
          q: "다음은 802.X 워킹그룹에 대한 내용 중 일부이다. ①, ② 워킹그룹의 주제를 영어로 적으시오. (2점)",
          extra: `<table class="xt"><tr><th>워킹그룹</th><th>주제</th></tr>
<tr><td>802.1</td><td>High Level Layer Interface</td></tr><tr><td>802.2</td><td>①</td></tr>
<tr><td>802.3</td><td>②</td></tr><tr><td>802.4</td><td>Token Bus</td></tr><tr><td>802.5</td><td>Token Ring</td></tr></table>`,
          blanks: [
            { label: "①", answer: ["logical link control", "llc", "logical link control (llc)", "logical link control(llc)"] },
            { label: "②", answer: ["csma/cd", "ethernet", "csma/cd (ethernet)", "csma/cd(ethernet)", "이더넷"] },
          ],
          show: "① Logical Link Control (LLC)   ② CSMA/CD (Ethernet)",
          exp: `802.2 = <b>LLC(Logical Link Control)</b>, 802.3 = <b>CSMA/CD(이더넷)</b>.
<small class="note">※ 같이 외우기: 802.11 = 무선 LAN, 802.15 = WPAN(블루투스)</small>`
        },
        {
          no: "5", ref: "PPT 밖 (3장 p.63에 이름만)", type: "short",
          q: "1987년 SCO(Santa Cruz Operations) System을 해킹한 인물을 적으시오. (2점)",
          answer: ["케빈 미트닉", "케빈미트닉", "미트닉", "kevin mitnick", "mitnick", "kevin david mitnick"], show: "케빈 미트닉 (Kevin Mitnick)",
          exp: `<b>케빈 미트닉</b>: 1987년 SCO 시스템 해킹. 1995년 시모무라 쓰토무의 컴퓨터를 <b>TCP 세션 하이재킹</b>으로 공격한 인물로도 유명 (3장 p.63).`
        },
        {
          no: "6", ref: "4장 · p.8", type: "blanks",
          q: "다음은 http response의 주요 실행 결과 코드이다. ① ~ ④에 해당하는 것을 적으시오. (단, ①과 ③은 영어로 적으시오) (4점)",
          extra: `<table class="xt"><tr><th>실행결과코드</th><th>내용</th></tr>
<tr><td>200</td><td>①</td></tr><tr><td>②</td><td>Forbidden</td></tr>
<tr><td>404</td><td>③</td></tr><tr><td>④</td><td>Gateway Timeout</td></tr></table>`,
          blanks: [
            { label: "①", answer: ["ok"] },
            { label: "②", answer: ["403"] },
            { label: "③", answer: ["not found"] },
            { label: "④", answer: ["504"] },
          ],
          show: "① OK   ② 403   ③ Not Found   ④ 504",
          exp: `<table class="xt"><tr><th>번대</th><th>뜻</th><th>주요 코드</th></tr>
<tr><td>200번대</td><td>성공</td><td>200 OK</td></tr>
<tr><td>400번대</td><td>클라이언트 측 에러</td><td>403 Forbidden, 404 Not Found</td></tr>
<tr><td>500번대</td><td>서버 측 에러</td><td>500 Internal Server Error, 503 Service Unavailable, 504 Gateway Timeout</td></tr></table>`
        },
        {
          no: "7", ref: "4장 · p.40 (XSS)", type: "blanks",
          q: "다음 로그에 대해 각 항목을 매핑하시오. (4점)",
          extra: `<div class="scroll"><pre class="log">2023-10-15 10:00:00 100.100.100.100
GET /XSS/GetCookie.asp?cookie=ASPSESSIONIDQQCAQDDA 443 - 200.200.200.200
Mozilla/5.0+(compatible;+MSIE+10.0;+Windows+NT+6.1;) 200 0 0 225</pre></div>`,
          blanks: [
            { label: "① 서버 포트", answer: ["443"] },
            { label: "② 서버 IP", answer: ["100.100.100.100"] },
            { label: "③ 클라이언트 IP", answer: ["200.200.200.200"] },
            { label: "④ 결과 코드 의미", answer: ["200", "ok", "200 ok", "200ok", "성공", "요청 성공", "요청성공", "200 성공", "200 요청 성공", "200=요청성공", "200 = 요청 성공(ok)", "요청 성공(ok)", "요청성공(ok)"] },
          ],
          show: "① 443   ② 100.100.100.100   ③ 200.200.200.200   ④ 200 = 요청 성공(OK)",
          exp: `로그 순서: 날짜·시간 → <b>서버 IP</b>(100.100.100.100) → 메서드·URL → <b>서버 포트</b>(443) → <b>클라이언트 IP</b>(200.200.200.200) → 브라우저 정보 → <b>실행 결과 코드</b>(200 = 성공).<br>
XSS로 탈취한 쿠키(ASPSESSIONID…)가 공격자 서버의 GetCookie.asp로 전달된 기록.`
        },
        {
          no: "8", ref: "3장 · p.45", type: "essay",
          q: "MACOF 공격에 대하여 설명하시오. (2점)",
          exp: `<b>답안 예시</b><br><b>스위치 재밍</b> 공격이다. 랜덤 MAC 주소를 가진 패킷을 스위치에 무한히 보내 <b>MAC 테이블 용량을 초과</b>시킨다.
스위칭 기능이 마비되어 패킷이 <b>모든 포트로 뿌려지고</b>(더미 허브처럼 동작), 공격자가 스니핑할 수 있다.`
        },
        {
          no: "9", ref: "3장 · p.71~72", type: "essay",
          q: "WPA는 WEP의 어떠한 단점을 보완한 것인지 설명하시오. (2점)",
          exp: `<b>답안 예시</b><br>WEP는 RC4에 <b>24비트 IV</b>를 쓰는데, 짧아서 <b>반복 사용</b>되므로 IV를 모으면 키를 쉽게 크래킹할 수 있다.
WPA는 <b>802.11i</b> 표준으로 이를 보완했고, WPA-1은 <b>TKIP</b>, WPA-2는 AES 기반 <b>CCMP</b>를 쓴다.`
        },
        {
          no: "10", ref: "3장 · p.73", type: "essay",
          q: "WPA-EAP/RADIUS는 WPA-PSK의 인증방식 대비하여 추가된 기능 4가지를 제공하고 있다. 이 4가지를 적으시오. (4점)",
          exp: `<b>정답</b><ol style="padding-left:20px"><li>사용자 인증을 수행한다.</li><li>사용 권한을 중앙에서 관리한다.</li>
<li>인증서, 스마트카드 등 다양한 인증을 제공한다.</li><li>세션별 암호화 키를 제공한다.</li></ol>`
        },
        {
          no: "11", ref: "3장 · p.63~64", type: "essay",
          q: "TCP 세션하이재킹을 그림을 그려서 설명하시오. (4점)",
          exp: `<b>그림 예시</b> (클라이언트·공격자·서버 세로선 3개 + 화살표)
<div class="scroll"><table class="xt seq"><tr><th>클라이언트</th><th>공격자</th><th>서버</th></tr>
<tr><td colspan="3">① 클라이언트 ◀━━━ 정상 TCP 세션 ━━━▶ 서버</td></tr>
<tr><td colspan="3">② 공격자: ARP 스푸핑 → 둘 사이 패킷이 공격자를 거침</td></tr>
<tr><td></td><td colspan="2">③ 공격자 ━━ RST (클라이언트 주소로) ━━▶ 서버</td></tr>
<tr><td></td><td colspan="2">④ 공격자 ◀━ SYN / SYN·ACK / ACK ━▶ 서버<br>(3-way handshake 다시)</td></tr>
<tr><td>✕ 연결 끊김</td><td colspan="2">⑤ 공격자 ◀━━ 세션 물려받음 ━━▶ 서버</td></tr></table></div>
<b>설명</b><ol style="padding-left:20px"><li>클라이언트와 서버가 정상 TCP 세션을 맺고 있다.</li>
<li>공격자가 ARP 스푸핑으로 둘 사이 패킷이 자신을 거치게 한다.</li>
<li>공격자가 클라이언트 주소로 서버에 <b>RST 패킷</b>을 보낸다.</li>
<li>서버는 시퀀스 넘버가 재설정됐다고 보고 3-way handshake(SYN → SYN/ACK → ACK)를 다시 한다.</li>
<li>공격자가 클라이언트 대신 TCP 연결을 물려받는다. 클라이언트는 연결이 끊긴다.</li></ol>`
        },
      ],
    },
    {
      name: "2023년 기말",
      note: "범위: 3장 42p(스니핑)~끝, 4·5·6·7장",
      sheet: ["sheets/sec-2023-final-1.jpg", "sheets/sec-2023-final-2.jpg"],
      qs: [
        {
          no: "문2", ref: "4장 웹 보안 · p.33~34",
          q: "다음 중 SQL 삽입 공격에 쓸 수 있는 특수 문자열이 아닌 것은?",
          opts: ["'or'1'='", "'or'1'='1", "'or''=''--", "'or''='"], answer: 0,
          exp: `입력값은 <code>password = '입력값'</code>의 따옴표 사이에 그대로 들어감.
<table class="xt"><tr><th>보기</th><th>끼운 결과</th><th>항상 참?</th></tr>
<tr><td>① <code>'or'1'='</code></td><td><code>'' or '1'=''</code> (1 = 빈칸)</td><td>✗</td></tr>
<tr><td>② <code>'or'1'='1</code></td><td><code>'' or '1'='1'</code> (1 = 1)</td><td>○</td></tr>
<tr><td>③ <code>'or''=''--</code></td><td><code>'' or ''='' --</code> (뒤는 주석)</td><td>○</td></tr>
<tr><td>④ <code>'or''='</code></td><td><code>'' or ''=''</code></td><td>○</td></tr></table>
①은 ②에서 끝의 1이 빠진 것 → 1과 빈칸을 비교하니 항상 거짓 → 로그인 우회 불가.`
        },
        {
          no: "문4", ref: "7장 암호 · p.24, p.27", type: "essay",
          q: "해시의 대표적인 MD5(32bit)에서는 충돌(collision)의 위험성을 갖고 있다. 이 충돌의 위험성에 대하여 설명하시오.",
          exp: `<b>답안 예시</b><br>충돌이란 <b>서로 다른 입력 데이터인데도 해시 결과값이 같게 나오는 상황</b>이다.
해시는 "데이터가 조금만 달라도 해시값이 완전히 달라진다"는 성질로 <b>무결성</b>을 확인하는 도구인데,
충돌이 생기면 공격자가 원본과 해시값이 같은 위조 데이터를 만들 수 있다. 그러면 위·변조를 해시로 잡아낼 수 없고,
해시를 쓰는 전자서명 등도 믿을 수 없게 된다. (그래서 MD5 대신 더 안전한 SHA 계열을 씀)`
        },
        {
          no: "문5", ref: "7장 암호 · p.13", type: "blanks",
          q: "※ 문5-6은 DES 알고리즘에 대한 내용이다.\nDES 암호화 확장과정을 통하여 ②, ③을 확장하시오.",
          extra: `<table class="xt"><tr><th></th><th>①</th><th>②</th><th>③</th><th>④</th></tr>
<tr><th>평문</th><td><code>0111</code></td><td><code>1001</code></td><td><code>1010</code></td><td><code>0101</code></td></tr>
<tr><th>확장</th><td></td><td>?</td><td>?</td><td></td></tr></table>`,
          blanks: [{ label: "②", answer: ["110011"] }, { label: "③", answer: ["110100"] }],
          show: "② 110011   ③ 110100",
          exp: `<b>규칙</b>: 4비트 블록 앞에 <b>앞 블록의 마지막 비트</b>, 뒤에 <b>다음 블록의 첫 비트</b>를 붙여 6비트로 만듦 (맨 끝은 맨 앞과 이어짐).
<br>슬라이드 예: 1011 1100 0111 → 110111 111000 001111
<table class="xt"><tr><th>평문</th><td>① 0111</td><td>② 1001</td><td>③ 1010</td><td>④ 0101</td></tr>
<tr><th>확장</th><td><code>101111</code></td><td><code><b>1</b>1001<b>1</b></code></td><td><code><b>1</b>1010<b>0</b></code></td><td><code>001010</code></td></tr></table>
② 1001: 앞(① 0111)의 끝 1 + 1001 + 뒤(③ 1010)의 첫 1<br>
③ 1010: 앞(② 1001)의 끝 1 + 1010 + 뒤(④ 0101)의 첫 0`
        },
        {
          no: "문6", ref: "7장 암호 · p.13", type: "blanks",
          q: "DES의 S-Box를 참고하여 ②, ③의 DES 암호화 결과값을 적으시오. (문5의 확장 결과 이용, 10진수 또는 2진수)",
          extra: SBOX_HTML,
          blanks: [{ label: "②", answer: ["11", "1011"] }, { label: "③", answer: ["9", "1001"] }],
          show: "② 11 (1011)   ③ 9 (1001)",
          exp: `<b>규칙</b>: 6비트 중 <b>첫 비트+끝 비트 → 행</b>, <b>가운데 4비트 → 열</b>.
(슬라이드 예: 111000 → 행 10₂=2, 열 1100₂=12 → 3)
<table class="xt"><tr><th></th><th>확장값</th><th>행(첫·끝)</th><th>열(가운데)</th><th>S-Box 값</th></tr>
<tr><th>②</th><td><code>110011</code></td><td>11₂ = 3</td><td>1001₂ = 9</td><td><b>11 = 1011</b></td></tr>
<tr><th>③</th><td><code>110100</code></td><td>10₂ = 2</td><td>1010₂ = 10</td><td><b>9 = 1001</b></td></tr></table>`
        },
        {
          no: "문8", ref: "7장 암호 · p.21~22", type: "short",
          q: "비대칭 암호화 알고리즘의 기능적 특징은 기밀성과 (   )이/가 대표적이다. (   )은?",
          answer: ["부인 방지", "부인방지", "non-repudiation", "nonrepudiation"], show: "부인 방지",
          exp: `비대칭 암호화의 기능 = <b>기밀성</b>(상대 공개키로 암호화 → 상대 개인키로만 복호화)
+ <b>부인 방지</b>(내 개인키로 암호화한 건 내 공개키로만 풀림 → 보낸 사실 발뺌 불가, 대칭 암호에는 없는 기능).`
        },
        {
          no: "문9", ref: "6장 악성코드 · p.19", type: "short",
          q: "다음의 설명에 해당하는 웜의 이름을 영어로 적으시오.",
          extra: `<div class="qbox">ICMP 패킷을 전송하면서 살아있는 시스템을 찾고 컴퓨터에 설정된 시스템IP를 기준으로 B클래스의 주소를 고정시킨 뒤
C클래스 대역의 IP를 계속 증가시키면서 ICMP 패킷을 전송하며 살아있는 시스템이 있으면 윈도우즈 시스템의 근본적인 취약점인
TCP/135 포트의 RPC DCOM의 수정될 수 없는 취약점을 이용하여 공격을 시도함으로써 네트워크에 장애를 발생하여 시스템을 비정상적으로 종료시킨다.</div>`,
          answer: ["welchia", "웰치아"], show: "Welchia (웰치아)",
          exp: `ICMP 패킷으로 살아있는 시스템을 찾고 윈도우 <b>RPC DCOM(TCP/135)</b> 취약점으로 침투하는 <b>시스템 공격형 웜</b>.
슬라이드의 시스템 공격형 웜 종류(아고봇, 블래스터, 웰치아) 중 ICMP 스캔으로 네트워크 장애를 일으키는 것이 웰치아.
(블래스터도 RPC DCOM을 쓰지만 ICMP 스캔은 하지 않음)`
        },
        {
          no: "문10", ref: "6장 악성코드 · p.12~14", type: "essay",
          q: "정상적인 파일이 CIH 바이러스와 버글러 바이러스에 동시에 감염된 후의 파일 구조를 도식화 하시오.",
          extra: `<div class="stackwrap"><div class="stack"><div>프로그램 시작 지점</div><div class="tall">프로그램</div><div>프로그램 종료</div></div>
<span class="cap">바이러스 감염 전 파일 구조 → 감염 후는?</span></div>`,
          exp: `<ul><li><b>CIH</b> = 1세대 <b>파일 바이러스</b> → 그림 6-5처럼 프로그램 <b>뒷부분</b>에 바이러스 코드 + 점프로 실행 흐름을 가로챔 (p.13)</li>
<li><b>버글러</b> = 2세대 <b>암호형 바이러스</b> → 그림 6-6처럼 [복호화 알고리즘 | 암호화된 바이러스 코드 | 복호화 키] 구조 (p.14)</li></ul>
<b>답안 예시 (감염 후 파일 구조)</b>
<div class="stack"><div>프로그램 시작 지점</div><div class="jmp">점프 (→ 바이러스 코드로)</div><div class="tall">프로그램</div><div>프로그램 종료</div>
<div class="cih">CIH 바이러스 코드</div><div class="bg">버글러: 복호화 알고리즘</div><div class="bg">버글러: 암호화된 바이러스 코드</div>
<div class="bg">버글러: 복호화 키</div><div class="jmp">점프 (→ 원래 프로그램으로)</div></div>
<small class="note">※ 핵심: ① 앞쪽 점프로 바이러스 코드가 먼저 실행되고, 뒤쪽 점프로 원래 프로그램으로 돌아감(6-5)
② 버글러 부분은 복호화 알고리즘·암호화된 코드·복호화 키로 나뉨(6-6). 두 바이러스 코드의 순서는 감염 순서에 따라 바뀔 수 있음.</small>`
        },
        {
          no: "문12", ref: "6장 악성코드 · p.21",
          q: "악성 루틴이 숨어 있는 프로그램으로 겉보기에는 정상적인 것 같지만 사용자가 프로그램을 실행시키면 악성코드가 실행되는 것은?",
          opts: ["바이러스", "PUP", "애드웨어", "트로이목마"], answer: 3,
          exp: `<b>트로이 목마</b> = 악성 루틴이 숨어 있는 프로그램. 겉보기에는 정상이지만 실행하면 악성 코드가 실행됨.
스스로 전파·다른 파일 감염은 하지 않음(바이러스·웜과 차이).`
        },
        {
          no: "문13", ref: "7장 암호 · p.15",
          q: "전자상거래, 금융, 무선통신 등에서 전송되는 개인 정보와 같은 중요한 정보를 보호하기 위해 1999년 2월 KISA와 국내 암호전문가들이 순수 국내 기술로 개발한 128비트 블록 암호화 알고리즘은?",
          opts: ["SEED", "ARIA", "DES", "AES"], answer: 0,
          exp: `전자상거래·금융·무선통신 정보 보호용으로 한국인터넷진흥원과 국내 전문가들이 순수 국내 기술로 개발한 128비트 블록 암호 = <b>SEED</b>.
(ARIA도 국산이지만 2004년, 경량·고속 환경용)`
        },
        {
          no: "문18", ref: "4장 웹 보안 · p.37",
          q: "클라이언트가 악성스크립트가 포함된 게시판 글을 읽을 경우 서버에서 악성스크립트가 클라이언트로 전달되어 클라이언트 시스템에서 실행되어 클라이언트의 정보를 유출하는 공격 기법은?",
          opts: ["XSS 공격", "SQL Injection 공격", "버퍼 오버플로 공격", "CSRF 공격"], answer: 0,
          exp: `<b>XSS 구조</b>: 취약한 서버에 XSS 코드 저장 → 사용자가 글에 접근 → 서버가 코드 포함 글을 전달
→ 사용자 브라우저에서 실행 → 결과(쿠키·세션 등)가 공격자에게 전달.`
        },
      ],
    },
    {
      name: "2024년 기말",
      note: "범위: 3장 42p(스니핑)~끝, 4·5·6·7장 (문12 과제 제외)",
      sheet: ["sheets/sec-2024-final-1.jpg"],
      sheetNote: "⚠️ 원본에 답이 필기되어 있음",
      qs: [
        {
          no: "문1", ref: "3장 네트워크 보안 · p.63~64",
          q: "TCP 세션하이재킹에 대한 설명으로 옳지 않은 것은? (2점)",
          opts: [
            "케빈 미트닉이 1995년에 시모무라 컴퓨터를 공격할 때 사용한 공격이다.",
            "TCP가 가진 고유한 취약점을 이용하여 클라이언트와 서버가 연결된 상태에서 로그인을 가로채는 공격이다.",
            "클라이언트와 서버가 TCP를 이용하고 있을 때 SYN 패킷을 보내어 일시적으로 TCP 세션을 끊고 로그인을 가로채는 공격이다.",
            "대응방안은 클라이언트에서 서버로 접속할 때 SSH와 같이 세션에 대한 높은 인증 프로토콜을 사용하는 것이다.",
          ], answer: 2,
          exp: `<ul><li>① 1995년 케빈 미트닉이 시모무라 쓰토무의 컴퓨터를 공격한 기술 → 맞음 (p.63)</li>
<li>② 두 시스템이 연결된 상태, 즉 로그인된 상태를 가로채는 것 → 맞음 (p.63)</li>
<li>③ <b>틀림.</b> 서버에 보내는 건 SYN이 아니라 <b>RST(reset) 패킷</b>임. RST를 받은 서버가 연결을 재설정(3-way 핸드셰이킹 다시)하는 틈에 공격자가 TCP 연결을 물려받음 (p.64)</li>
<li>④ SSH처럼 세션 인증 수준이 높은 프로토콜 사용 → 맞는 대응책 (슬라이드엔 MAC 주소 고정으로 ARP 스푸핑 막기도 나옴)</li></ul>`
        },
        {
          no: "문2", ref: "4장 웹 보안 · p.33~34",
          q: "다음 중 SQL 삽입 공격에 쓸 수 있는 특수 문자열이 아닌 것은? (2점)",
          opts: ["'or'1'='", "'or'1'='1", "'or''=''--", "'or''='"], answer: 0,
          exp: `입력값은 <code>password = '입력값'</code>의 따옴표 사이에 그대로 들어감.
<table class="xt"><tr><th>보기</th><th>끼운 결과</th><th>항상 참?</th></tr>
<tr><td>① <code>'or'1'='</code></td><td><code>'' or '1'=''</code> (1 = 빈칸)</td><td>✗</td></tr>
<tr><td>② <code>'or'1'='1</code></td><td><code>'' or '1'='1'</code> (1 = 1)</td><td>○</td></tr>
<tr><td>③ <code>'or''=''--</code></td><td><code>'' or ''='' --</code> (뒤는 주석)</td><td>○</td></tr>
<tr><td>④ <code>'or''='</code></td><td><code>'' or ''=''</code></td><td>○</td></tr></table>
①은 ②에서 끝의 1이 빠진 것 → 1과 빈칸을 비교하니 항상 거짓 → 로그인 우회 불가.`
        },
        {
          no: "문3", ref: "범위 밖 (슬라이드에 없음)", type: "essay",
          q: "리버싱 엔지니어링을 하기 위한 대표적인 분석도구 2개만 적으시오. (4점)",
          exp: `<b>정답 예시: OllyDbg(올리디버거), IDA Pro</b><br>
그 외에 x64dbg, Ghidra 등도 대표적인 리버싱 도구. 3~7장 슬라이드에는 나오지 않아서 참고용.`
        },
        {
          no: "문4", ref: "7장 암호 · p.15", type: "short",
          q: "전자상거래, 금융, 무선통신 등에서 전송되는 개인 정보와 같은 중요한 정보를 보호하기 위해 1999년 2월 KISA와 국내 암호전문가들이 순수 국내 기술로 개발한 128비트 블록 암호화 알고리즘은? (2점)",
          answer: ["seed", "시드"], show: "SEED",
          exp: `1999년 2월 KISA와 국내 전문가들이 순수 국내 기술로 개발한 128비트 블록 암호 = <b>SEED</b>.
(ARIA는 2004년 국산 암호라 헷갈리지 말 것)`
        },
        {
          no: "문5", ref: "7장 암호 · p.13", type: "blanks",
          q: "아래표는 DES 암호키 적용 후이다. ③에 대하여 확장(확산)하고 S-Box 이후 결과값을 적으시오. (2점)",
          extra: `<div class="scroll"><table class="xt"><tr><th></th><th>①</th><th>②</th><th>③</th><th>④</th><th>⑤</th></tr>
<tr><th style="white-space:nowrap">암호키<br>적용 후</th><td><code>0111</code></td><td><code>1001</code></td><td><code>1010</code></td><td><code>0101</code></td><td><code>1111</code></td></tr>
<tr><th>확장</th><td></td><td></td><td>?</td><td></td><td></td></tr></table></div>${SBOX_HTML}`,
          blanks: [{ label: "③ 확장", answer: ["110100"] }, { label: "S-Box 결과", answer: ["9", "1001"] }],
          show: "확장 110100 → S-Box 결과 9 (1001)",
          exp: `<b>① 확장</b>: 4비트 블록 앞에 <b>앞 블록의 마지막 비트</b>, 뒤에 <b>다음 블록의 첫 비트</b>를 붙임.<br>
③ 1010 → 앞(② 100<b>1</b>)의 끝 1 + 1010 + 뒤(④ <b>0</b>101)의 첫 0 = <code>110100</code><br>
<b>② S-Box</b>: 첫·끝 비트 → 행, 가운데 4비트 → 열<br>
110100 → 행 1_0 = 10₂ = <b>2</b>, 열 1010₂ = <b>10</b> → S-Box 2행 10열 = <b>9 = 1001</b>
<small class="note">※ 2023년 기말 문5·6의 ③과 같은 값.</small>`
        },
        {
          no: "문6", ref: "3장 네트워크 보안 · p.71~72", type: "essay",
          q: "WEP 방식의 보안 문제점을 해결한 WPA-1의 공식명칭은 IEEE (①)이다. 이때, (②) WEP 방식의 보안 취약점은? (4점)",
          exp: `<b>정답: ① 802.11i　② 짧은 24비트 IV가 반복 사용되는 것</b>
<ul><li>① WPA는 WEP의 문제점을 해결하려고 만든 <b>802.11i</b> 보안 표준의 일부 (p.72)</li>
<li>② WEP는 암호화 키와 함께 <b>24비트 IV</b>를 쓰는데, 길이가 짧아 같은 IV가 반복됨. 공격자가 패킷 속 IV를 충분히 모으면 WEP 키를 <b>1분 이내에도 크래킹</b>할 수 있음 (p.71)</li></ul>`
        },
        {
          no: "문7", ref: "3장 네트워크 보안 · p.69, 72", type: "blanks",
          q: "WPA-1(TKIP)는 (①)를 기반으로 하는 (②) 암호화 방식을 사용하며 WPA-2(CCMP)는 128비트 키를 사용하는 CCM 모드의 (③) 블록 암호화 방식을 사용한다. (6점)",
          blanks: [
            { label: "①", answer: ["wep"] },
            { label: "②", answer: ["rc4"] },
            { label: "③", answer: ["aes"] },
          ],
          show: "① WEP   ② RC4   ③ AES",
          exp: `<ul><li>① TKIP(WPA-1)는 <b>WEP의 취약점을 해결하려고 만든 표준</b>이라 WEP 구조를 그대로 기반으로 씀
(기존 WEP 장비에서 펌웨어 업데이트만으로 쓸 수 있게 설계됨) (p.72)</li>
<li>② 슬라이드: "TKIP가 <b>RC4</b>를 암호에 사용하는 반면 CCMP는 AES를 기반으로 함" (p.72). WEP도 RC4가 기본 (p.69)</li>
<li>③ 슬라이드: "CCMP(WPA-2)는 128비트 블록 키를 사용하는 CCM모드의 <b>AES</b> 블록 암호 방식" (p.72)</li></ul>`
        },
        {
          no: "문8", ref: "4장 웹 보안 · p.8", type: "short",
          q: "http response의 실행 응답 코드 중 '503 error'에 대한 공식 응답 코드 이름을 영어로 적으시오. (2점)",
          answer: ["service unavailable", "503 service unavailable"], show: "Service Unavailable",
          exp: `슬라이드 표 4-1에서 500번대 = <b>서버 측 에러</b>(서버가 요구를 처리할 수 없을 때).
503의 공식 이름은 <b>Service Unavailable</b>(서버 과부하·점검 등으로 일시적으로 서비스 불가).
<small class="note">※ 같이 외우면 좋은 것: 200 OK, 403 Forbidden, 404 Not Found, 500 Internal Server Error</small>`
        },
        {
          no: "문9", ref: "4장 웹 보안 · p.46~47", type: "short",
          q: "다음의 설명에 해당하는 공격기법은? (2점)",
          extra: `<div class="qbox">방화벽의 인바운드 정책에서는 80포트 외에 필요한 포트만 빼고 모두 막아놓는다.
아웃바운드 정책에서는 별다른 필터링을 수행하지 않는 경우가 많다. 이러한 허점을 이용하여 접속한다.</div>`,
          answer: ["리버스 텔넷", "reverse telnet", "리버스텔넷"], show: "리버스 텔넷 (Reverse Telnet)",
          exp: `방화벽은 들어오는(인바운드) 건 막지만 나가는(아웃바운드) 건 거의 안 막음 → 공격자가 웹 서버를 장악한 뒤
<b>웹 서버 쪽에서 공격자 PC로 텔넷 연결을 거꾸로 보내게</b> 해서 셸을 얻음.<br>
과정: 웹 셸 업로드로 명령 창 획득 → nc(netcat) 같은 리버스 텔넷 툴 업로드 → 공격자 PC에서 대기 → 서버가 공격자에게 접속`
        },
        {
          no: "문10", ref: "4장 웹 보안 · p.44",
          q: "파일 목록을 열람할 수 있는 취약점은? (2점)",
          opts: ["디렉터리 리스팅", "파일 업로드", "디렉터리 탐색", "파일 다운로드"], answer: 0,
          exp: `<b>디렉터리 리스팅</b>: 웹 브라우저에서 웹 서버의 특정 디렉터리를 열면 그 안의 파일 목록이 모두 나열되는 취약점.
관리자의 설정 실수나 웹 서버 취약점 때문에 생김. (구글 해킹 <code>intitle:index.of</code>로 찾을 수 있음, p.28)`
        },
        {
          no: "문11", ref: "6장 악성코드 · p.28", type: "short",
          q: "다음의 설명에 해당하는 윈도우 프로세스는? (2점)",
          extra: `<div class="qbox">DLL에 의해 실행되는 기본 프로세스이며 한 시스템에서 여러 개의 프로세스를 볼 수 있으며
백도어 웜 중 아고봇, 블래스터 웜, 웰치아 등 시스템 공격형 웜에 의해 공격받으며 최근에는 이 프로세스만 공격하는 랜섬웨어도 등장하였다.</div>`,
          answer: ["svchost.exe", "svchost"], show: "svchost.exe",
          exp: `<b>svchost.exe</b>(service host process) = DLL에 의해 실행되는 기본 프로세스.
슬라이드에도 "악성 코드가 주로 사용하는 서비스명은 csrss와 svchost"라고 나옴. 한 시스템에 여러 개가 떠 있어서 악성코드가 숨기 좋음.`
        },
      ],
    },
  ],
};
