---
title: "더 복잡한 암호가 답은 아니다: 40년간의 암호 정책 변화와 AI 시대의 인증"
description: "암호는 어떤 조합으로 만들어야 할까요? 문자 조합과 정기 변경을 강제하던 가이드가 왜 바뀌었는지 살펴보고, 제품과 서비스가 암호를 다루는 방법과 AI 시대의 고민을 정리합니다."
pubDatetime: 2027-01-01T00:30:00+09:00
modDatetime: 2027-01-01T01:30:00+09:00
tags:
  - security
  - ai
---

나는 지금도 보안 제품을 만들고 있다. 그런데 암호를 등록하는 화면은 여전히 숫자와 특수문자를 넣게 하고, 예전에 쓴 암호는 다시 쓰지 못하게 한다. 이용자는 암호를 등록하기가 어렵다. 어렵게 등록한 암호는 기억하지 못해 또 바꾼다. 이상한 일이다. 안전하라고 만든 규칙이 오히려 보안을 약하게 만드는 것 같다.

2017년 미국 NIST의 가이드만 봐도 문자 조합을 강제하지 말라고 되어 있다. 보통은 가이드의 벽이 높아서 따라가지 못한다. 암호는 반대다. **예전 가이드를 지키느라 보안성이 낮아지고 있다**고 나는 생각한다. 그래서 가이드가 어떻게 바뀌었고 근거는 무엇인지 정리해 보았다. 이 글에서 암호는 로그인할 때 쓰는 비밀번호를 뜻한다.

**결론부터 쓰면, 암호는 복잡해 보이는 것보다 예측하기 어려운 것이 중요하다.** 사람에게 문자 조합을 강제하는 것보다 충분한 길이를 확보하고, 흔하거나 유출된 암호를 차단하는 편이 효과적이다. 길어도 뻔한 암호는 약하다. 정해진 날짜마다 바꾸게 하는 대신 유출됐을 때 바꾸고, 서비스마다 다른 암호를 써야 한다.

## 조합 규칙은 사라지고, 최소 길이는 늘었다

미국 국립표준기술연구소(NIST)의 디지털 신원 가이드는 여러 나라의 암호 정책이 참고하는 문서다. 미국 연방기관의 시스템에 적용하려고 만들었고, 민간은 자발적으로 쓸 수 있다. 우리나라 기업이 반드시 지켜야 하는 법은 아니다.

2025년에 나온 [4차 개정판](https://pages.nist.gov/800-63-4/sp800-63b/authenticators)에서 암호에 관한 요구를 추리면 이렇다. 이 문서는 반드시 지킬 것(SHALL)과 권고(SHOULD)를 구분한다.

| 항목 | 2017년 3차 개정판 | 2025년 4차 개정판 |
| --- | --- | --- |
| **최소 길이** | 8자 (의무) | 암호만으로 로그인하면 **15자** (의무). 다중 인증(MFA)의 일부로만 쓰면 더 짧아도 되지만 8자 이상 (의무) |
| **최대 길이** | 64자 이상 허용 (권고) | 64자 이상 허용 (권고) |
| **문자 조합 강제** | 하지 않는 것이 좋다 (권고) | **금지** (의무) |
| **정기 변경 강제** | 하지 않는 것이 좋다 (권고) | **금지** (의무) |
| **유출된 증거가 있을 때** | 변경하게 한다 (의무) | 변경하게 한다 (의무) |
| **흔하거나 유출된 암호** | 차단 (의무) | 차단 (의무) |

글자 수 규칙까지 사라졌다고 생각하기 쉽지만 그렇지 않다. 사라진 것은 문자의 종류를 섞으라는 규칙이다. 암호만으로 로그인할 때의 최소 길이는 오히려 두 배 가까이 늘었다. MFA를 쓸 때의 8자도 줄이라는 뜻이 아니라, 그보다 짧으면 안 된다는 하한이다.

## 가이드는 40년 동안 이렇게 바뀌었다

| 연도 | 가이드 | 암호에 요구한 것 |
| --- | --- | --- |
| 1985 | [미국 연방 표준 FIPS 112](https://nvlpubs.nist.gov/nistpubs/Legacy/FIPS/fipspub112.pdf) | 최소 4자, 최대 1년까지 사용 |
| 2003 | NIST SP 800-63 부록 A | 대문자와 특수문자를 섞고 정기적으로 변경 |
| 2008 | [KISA 패스워드 안내서](https://zdnet.co.kr/view/?no=20181106144404) | 3종류 이상 8자, 또는 2종류 이상 10자 |
| 2016 | [영국 NCSC](https://www.ncsc.gov.uk/blog-post/problems-forcing-regular-password-expiry) | 정기 변경을 강제하지 말 것 |
| 2017 | [NIST 3차 개정](https://pages.nist.gov/800-63-3/sp800-63b.html) | 조합 규칙과 정기 변경을 요구하지 않도록 권고 |
| 2019 | [마이크로소프트 윈도 보안 기준](https://learn.microsoft.com/en-us/archive/blogs/secguide/security-baseline-final-for-windows-10-v1903-and-windows-server-v1903) | 암호 만료 정책 삭제. “낡고 가치가 매우 낮은 수단” |
| 2019 | [KISA 안내서 개정](https://slownews.kr/141382) | 정기 변경 항목 삭제 |
| 2025 | [NIST 4차 개정](https://pages.nist.gov/800-63-4/sp800-63b/authenticators) | 조합 규칙과 정기 변경 금지, 단독 사용 시 15자 |
| 2026 | [영국 NCSC](https://www.ncsc.gov.uk/news/ncsc-leave-passwords-in-the-past-passkeys-are-the-future) | 소비자의 첫 번째 로그인 수단으로 패스키 권고 |

2003년의 부록을 쓴 빌 버는 2017년 인터뷰에서 [“내가 한 일의 상당 부분을 후회한다”](https://fortune.com/2017/08/07/password-recommendation-special-characters/)고 말했다. 규칙을 만든 사람도 그 한계를 인정한 셈이다.

국내 규정도 구체적인 숫자를 덜어 냈다.

- **개인정보:** 예전 기준은 개인정보를 다루는 직원의 암호에 [2종류 10자 또는 3종류 8자, 반기별 1회 이상 변경](https://itwiki.kr/images/2/2d/%EA%B0%9C%EC%9D%B8%EC%A0%95%EB%B3%B4%EC%9D%98_%EC%95%88%EC%A0%84%EC%84%B1_%ED%99%95%EB%B3%B4%EC%A1%B0%EC%B9%98_%EA%B8%B0%EC%A4%80(%EA%B3%A0%EC%8B%9C)_%EA%B0%9C%EC%A0%95_%EC%A0%84%ED%9B%84_%EB%8C%80%EB%B9%84%ED%91%9C.pdf)을 요구했다. [지금 고시](https://www.law.go.kr/행정규칙/개인정보의안전성확보조치기준)는 “인증수단을 안전하게 적용하고 관리하여야 한다”고만 정한다. 대신 일정 횟수 이상 인증에 실패하면 접근을 제한하게 한다.
- **금융:** 예전 전자금융감독규정은 내부 직원의 암호에 [숫자, 영문자, 특수문자를 섞은 8자 이상, 분기별 1회 이상 변경](https://www.lawnb.com/Info/ContentView?sid=L006FBC03E307C6F)을 요구했다. 2025년 2월에 이 조항이 삭제되고, [직원의 인증수단은 발급, 보관, 주기적 변경 등을 포함한 관리방안을 세워 운용하도록](https://www.law.go.kr/행정규칙/전자금융감독규정) 바뀌었다(제19조의2). 글자 수와 주기는 사라졌지만 **주기적 변경이라는 말은 남아 있다.** 이용자의 암호에는 제3자가 쉽게 유추할 수 없는 작성규칙과 등록·변경 절차를 두게 한다(제34조의3).

## 조합 규칙은 사람을 예측하기 쉽게 만든다

조합 규칙을 만나면 사람은 비슷하게 행동한다. 첫 글자를 대문자로 바꾸고, 끝에 1을 붙이고, 그래도 안 되면 느낌표를 붙인다. `password`는 `Password1!`이 된다. 규칙은 통과하지만 공격자도 이 순서를 안다.

2010년 플로리다 주립대 등의 연구진이 [실제로 유출된 암호를 분석한 결과](https://web.cs.wpi.edu/~cshue/archived/2012_s_cs525/papers/passwords_revealed-weir.pdf)도 그랬다. 숫자와 다른 문자를 섞은 7자 이상의 암호 가운데 77%가 숫자를 맨 뒤에 붙였다. 단어 끝에 `1` 하나만 붙여 보는 공격으로도 11%가 뚫렸다.

길이의 효과는 카네기멜런대의 [2014년 실험](https://www.andrew.cmu.edu/user/nicolasc/publications/S+-CHI14.pdf)에서 볼 수 있다. 정책마다 약 1,000명에게 암호를 만들게 하고 약 1조 번까지 추측했다. 암호 해시가 유출된 상황에 가까운 조건이다.

![암호 정책별로 뚫린 비율 막대그래프. 8자에 4종류 조합과 사전 검사는 23.5%, 12자 이상은 24.5%, 12자에 3종류 조합은 16.0%, 16자 이상은 12.4%, 16자에 단어 두 개 이상은 6.6%, 16자에 3종류 조합은 1.4%](/assets/images/password-policy-cracked.svg)

이 결과에는 눈여겨볼 점이 세 가지 있다.

1. **1조 번을 추측하면 조합 없는 16자가 4종류를 섞은 8자보다 강했다.** 뚫린 비율이 절반 수준이다.
2. **길이와 조합을 함께 요구하면 가장 강했다.** 대신 16자에 3종류를 섞게 하자 만들기도, 기억하기도, 입력하기도 가장 힘들어했다. 조합이 쓸모없는 것이 아니라 얻는 것에 비해 비싸다.
3. **길이만 늘린다고 끝나지 않는다.** 추측을 100만 번으로 제한하면 결과가 뒤집힌다. 16자는 5.2%, 4종류를 섞은 8자는 0.6%가 뚫렸다. 이 실험의 8자 정책은 사전 단어를 걸러 냈지만 16자 정책에는 그런 검사가 없었다. 길어도 뻔한 암호가 있다는 뜻이다. 그래서 NIST는 흔하거나 유출된 암호를 막는 **차단 목록**을 함께 요구한다.

사람이 고르지 않고 무작위로 만든 암호라면 길이의 효과를 계산할 수 있다. 아래는 암호를 bcrypt(작업 계수 10)로 저장한 서비스가 유출됐을 때, 모든 경우를 시험하는 데 걸리는 시간이다. 속도는 [Hive Systems가 2026년에 RTX 5090 16장으로 측정한 값](https://www.hivesystems.com/blog/are-your-passwords-in-the-green)인 초당 138,675회를 썼다.

| 무작위 암호 | 경우의 수 | 모두 시험하는 시간 |
| --- | --- | --- |
| 소문자 8자 | 약 2,090억 | 약 17일 |
| 대소문자, 숫자, 특수문자 8자 | 약 576조 | 약 132년 |
| 소문자 12자 | 약 9.5경 | 약 2만 2천 년 |
| **소문자 15자** | 약 17해 | **약 3억 8천만 년** |

이 표에는 조건이 있다.

- 모든 문자를 **고르게 무작위로** 뽑았다고 가정했다. 네 종류를 섞은 8자는 문자 70종으로 계산했다.
- 마지막 하나까지 시험하는 시간이다. 평균으로는 절반이면 찾는다.
- 장비가 늘거나 저장 방식이 바뀌면 시간도 크게 달라진다. 같은 암호라도 빠른 해시로 저장했다면 훨씬 빨리 뚫린다.

그래도 비율은 변하지 않는다. 소문자 15자는 네 종류를 섞은 8자보다 경우의 수가 약 290만 배 많다. 다만 사람이 직접 지은 암호, 같은 단어를 이어 붙인 암호, 이미 유출된 암호에는 이 계산을 쓸 수 없다. 길이가 아니라 예측하기 어려운 정도가 진짜 기준이기 때문이다.

## 빠른 대입을 막으면 조합의 중요성은 줄어든다

조합을 권한 이유는 무차별 대입 공격(브루트포스)을 막기 위해서였다. 그렇다면 거꾸로 물을 수 있다. 빠르게 대입하지 못하게 하면 조합이 필요할까?

아이폰이 좋은 예다. 암호를 틀릴수록 [기다리는 시간이 길어진다](https://support.apple.com/guide/security/sec20230a10d/web). 네 번째에 1분, 다섯 번째에 5분, 아홉 번째에는 8시간이다. 열 번을 틀리면 컴퓨터에 연결할 때까지 잠기고, 설정에 따라 데이터를 지운다. 숫자 여섯 자리는 100만 가지뿐이지만 열 번밖에 시도하지 못하면 무작위 암호를 맞힐 확률은 10만분의 1이다. 생일이나 `123456`처럼 뻔한 암호가 아니라면 말이다.

이 생각은 아이폰이 처음이 아니다. 1974년 이전의 [TENEX 운영체제](https://www.sjoerdlangkemper.nl/2016/11/01/tenex-password-bug/)는 암호가 틀리면 3초 뒤에 응답했다. 1985년 [미국 국방부 지침](https://irp.fas.org/nsa/rainbow/std002.htm)은 로그인 시도를 1초에서 1분에 한 번으로 제한하라고 권했다. 틀릴수록 더 오래 기다리게 하는 방식은 [1992년에 처음 출원된 특허](https://uspto.report/patent/grant/5559505)에 나온다. 내가 확인한 범위에서는 TENEX가 가장 이르고, 애플이 이 방식 자체를 특허로 가졌다는 자료는 찾지 못했다.

아이폰에서 더 주목할 점은 따로 있다. 암호를 **기기마다 다른 하드웨어 키와 묶어서**, 데이터를 다른 컴퓨터로 옮겨 빠르게 대입할 수 없게 했다. 대기 시간은 보안 칩이 지키므로 재시동해도 사라지지 않는다.

그래서 **아이폰의 여섯 자리를 웹 서비스의 짧은 암호를 정당화하는 근거로 쓰면 안 된다.** 기기 잠금 암호는 그 기기를 손에 쥐어야 시험할 수 있다. NIST도 기기 안에서만 확인하는 암호는 따로 다룬다. 최소 4자, 권고 6자로 짧은 대신 연속 실패를 10번까지만 허용한다.

### 재시도 제한이 통하지 않는 곳이 있다

웹 서비스는 아이폰과 다르다. 공격은 두 갈래로 나뉜다.

- **로그인 화면에 대입하는 공격:** 재시도 제한이 가장 잘 듣는다. NIST도 [이런 공격은 시도 속도를 제한해 막을 수 있다](https://pages.nist.gov/800-63-4/sp800-63b/passwords)고 설명한다.
- **유출된 해시에 대입하는 공격:** 서버의 암호 저장소가 통째로 유출되면 공격자는 자기 컴퓨터에서 대입한다. 로그인 화면을 거치지 않으니 재시도 제한이 없다. 이때는 암호의 예측하기 어려운 정도와, 일부러 느리게 만든 암호 저장용 해시 함수가 버텨 준다.

앞에서 본 1조 번의 추측과 132년이라는 계산은 두 번째 경우다. 그래서 **재시도 제한은 특수문자를 없앨 근거가 되지만, 길이까지 없앨 근거는 되지 않는다.**

### 남의 계정을 일부러 잠그면 어떻게 할까

재시도 제한에는 부작용이 있다. 아이디만 알면 누구나 일부러 틀려서 남의 계정을 잠글 수 있다. 아이폰은 기기를 손에 쥐어야 시도할 수 있지만, 웹 로그인은 지구 반대편에서도 할 수 있다. 보안 장치가 서비스 거부 공격의 도구가 되는 셈이다.

목표는 **정상 이용자의 접근을 최대한 보장하면서 공격을 제한하는 것**이다. 계정을 통째로 잠그기보다 의심스러운 시도를 먼저 막는다.

1. **익숙한 기기와 낯선 기기를 따로 센다.** 마이크로소프트 Entra는 [익숙한 위치와 낯선 위치의 실패 횟수를 따로 관리](https://learn.microsoft.com/en-us/entra/identity/authentication/howto-password-smart-lockout)한다. OWASP는 로그인에 성공한 기기에 쿠키를 심어 [따로 세는 방법](https://community.owasp.org/Slow_Down_Online_Guessing_Attacks_with_Device_Cookies)을 소개한다. 공격자가 낯선 기기에서 틀려도 주인은 쓰던 기기로 들어올 가능성이 높다.
2. **영구 잠금 대신 점점 길게 기다리게 한다.** NIST는 [30초에서 1시간까지 늘리는 방식](https://pages.nist.gov/800-63-4/sp800-63b/authenticators)을 예로 든다. 봇인지 확인하는 절차와 접속 위치 같은 위험 신호도 함께 쓴다.
3. **같은 오답은 한 번만 센다.** 예전 암호가 저장된 앱이 계속 접속을 시도해도 주인이 잠기지 않는다. Entra와 아이폰이 모두 이렇게 한다.
4. **잠겨도 들어올 문을 남긴다.** OWASP는 계정이 잠긴 동안에도 [암호 찾기로 로그인할 수 있게](https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html) 하라고 권한다.
5. **암호가 없는 길을 둔다.** 패스키는 암호 실패 횟수와 따로 관리할 수 있다. 암호 로그인이 막혀도 주인은 패스키로 들어온다.

익숙한 기기를 믿는 방법도 완전하지는 않다. 쿠키를 훔치면 공격자도 익숙한 기기로 보일 수 있다. 반대로 주인이 새 휴대폰으로 처음 접속하면 공격자와 똑같이 낯선 기기다. 그래서 기기별 횟수와 별도로 계정 전체의 실패 횟수에도 한도를 두고, 4번과 5번을 함께 마련해야 한다.

## 정기 변경은 다음 암호를 예측하기 쉽게 만든다

정기 변경은 훔친 암호를 쓸 수 있는 기간을 줄이자는 생각이었다. 문제는 사람이 새 암호를 만들지 않고 이전 암호를 고친다는 데 있다.

- 노스캐롤라이나대 연구진은 정기 변경을 적용한 7,700여 개 계정의 암호 이력을 분석했다. [이전 암호를 알면 41%는 3초 안에 다음 암호를 알아낼 수 있었다](https://www.cs.unc.edu/~fabian/papers/PasswordExpire.pdf). 온라인에서도 계정의 17%는 다섯 번 안에 뚫렸다.
- 2018년 [직장인 설문](https://users.ece.cmu.edu/~lbauer/papers/2018/soups2018-expiration.pdf)에서는 356명 가운데 67%가 마지막으로 바꾼 암호를 이전 암호를 고쳐 만들었다고 답했다.

흥미롭게도 같은 연구에서 응답자의 82%는 자주 바꾸면 침입이 줄어든다고 믿었다. 정기 변경은 안전해졌다는 느낌은 주지만, 공격자가 이미 이전 암호를 가졌다면 막는 힘이 약하다.

그렇다고 바꾸지 않아도 된다는 말은 아니다. **유출됐거나 유출이 의심되면 바로, 이전과 전혀 다른 암호로 바꿔야 한다.** 날짜가 아니라 사건이 기준이다.

## 재사용에는 두 종류가 있다

### 이전에 쓴 암호로 돌아가기

많은 서비스가 최근에 쓴 암호를 다시 쓰지 못하게 한다. 이 규칙은 정기 변경의 짝이다. 바꾸라고 했더니 원래 암호로 되돌아가는 것을 막으려고 생겼다.

NIST 4차 개정판의 암호 항목에는 이력 검사 요구가 없다. 정기 변경을 없애면 이력 검사의 쓸모도 크게 줄어든다고 나는 생각한다. NIST가 그렇게 말한 것은 아니다. 다만 **유출돼서 바꾼 암호와, 그것을 조금 고친 암호로는 돌아가지 못하게 해야 한다.**

여기에는 구현할 때의 함정이 있다. 저장한 해시만으로는 두 암호가 비슷한지 알 수 없다. 그렇다고 비교하려고 이전 암호를 평문이나 복호화할 수 있는 형태로 보관하면 더 큰 위험을 만든다. 변경 화면에서 현재 암호를 함께 입력받아 그 순간에만 비교하거나, 흔한 암호와 유출된 암호에 숫자나 기호를 붙인 변형까지 차단하는 방법이 현실적이다.

### 여러 서비스에서 같은 암호 쓰기

더 위험한 것은 이쪽이다. 2014년 연구는 [사용자의 43~51%가 여러 사이트에서 같은 암호를 쓴다](https://www.ndss-symposium.org/ndss2014/tangled-web-password-reuse)고 추정했다. 한 곳에서 유출되면 공격자는 그 아이디와 암호를 다른 서비스에 그대로 넣어 본다. 이것을 크리덴셜 스터핑이라고 한다. 이때는 30자짜리 암호도 소용이 없다.

국내에서도 큰 사고가 있었다. GS리테일은 2024년 6월부터 2025년 2월까지 이 공격으로 [약 166만 명의 개인정보가 유출돼 과징금 128억 3,600만 원](https://zdnet.co.kr/view/?no=20260831091556)을 부과받았다. 개인정보보호위원회가 지적한 것은 이용자의 암호 습관이 아니었다. 같은 IP에서 짧은 시간에 대량 로그인이 일어나는데도 탐지하고 차단하지 못한 서비스의 책임이었다.

## 잘 만든 암호에도 한계가 있다: MFA와 패스키

지금까지의 대책을 다 지켜도 남는 문제가 있다. 암호는 **아는 사람이면 누구나 쓸 수 있는 비밀**이다. 다른 곳에서 유출되거나 가짜 화면에 입력하는 순간, 서버는 주인과 공격자를 구별하지 못한다. 길이도 재시도 제한도 한 번에 맞는 암호를 넣는 공격자는 막지 못한다.

### MFA: 암호를 알아도 들어오지 못하게

다중 인증(MFA)은 아는 것에 가진 것이나 신체 정보를 더한다. 암호를 알아내도 그것만으로는 로그인할 수 없다. 마이크로소프트가 의심스러운 활동이 있었던 Azure AD 계정을 분석했더니, MFA는 [계정 탈취 위험을 99.22% 줄였다](https://arxiv.org/abs/2305.00945). 암호가 이미 유출된 경우에도 98.56%를 줄였다. 크리덴셜 스터핑에 특히 유용한 이유다.

하지만 MFA라고 다 같지는 않다. 구글의 [2019년 연구](https://security.googleblog.com/2019/05/new-research-how-effective-is-basic.html)에서 방식별 차이가 드러났다.

| 추가 인증 | 자동화된 봇 | 대량 피싱 | 특정인을 노린 공격 |
| --- | --- | --- | --- |
| 문자 인증번호 | 100% 차단 | 96% 차단 | 76% 차단 |
| 휴대폰 알림 승인 | 100% 차단 | 99% 차단 | 90% 차단 |
| 보안 키 | 수치 없음 | 수치 없음 | 보안 키만 쓴 이용자 중 피해자 없음 |

문자로 받은 인증번호도 결국 사람이 옮겨 적는 비밀이기 때문이다. 가짜 화면이 암호와 인증번호를 받아 곧바로 진짜 사이트에 넣으면 뚫린다.

2022년 Cloudflare가 이 공격을 받았다. [직원 3명이 가짜 화면에 암호를 입력했지만](https://blog.cloudflare.com/2022-07-sms-phishing-attacks) 침입은 실패했다. 모든 직원이 진짜 사이트의 주소를 확인하고서야 동작하는 보안 키를 쓰고 있었기 때문이다. 직원은 속았지만 보안 키는 속지 않았다.

### 패스키: 서버에 비밀을 남기지 않기

보안 키는 안전하지만 따로 사서 들고 다녀야 한다. 이 원리를 누구나 가진 휴대폰과 컴퓨터로 옮긴 것이 패스키다. 2022년 5월 애플, 구글, 마이크로소프트가 [지원을 함께 넓히기로](https://www.apple.com/newsroom/2022/05/apple-google-and-microsoft-commit-to-expanded-support-for-fido-standard/) 하면서 빠르게 퍼졌다. 이들은 암호에만 의존하는 인증을 웹의 가장 큰 보안 문제 중 하나로 꼽았다.

패스키는 서비스마다 공개 키와 개인 키 한 쌍을 만든다. [개인 키는 이용자 쪽에 남고 서버에는 공개 키만](https://support.apple.com/en-us/102195) 저장한다. 로그인할 때는 지문이나 얼굴, 기기 암호로 잠금을 풀면 개인 키로 서명한다. 그래서 서버에는 훔쳐서 다시 쓸 수 있는 비밀 정보가 없다. 개인 키가 기기 하나에만 있는 것은 아니다. 동기화되는 패스키는 [종단간 암호화](https://fidoalliance.org/passkeys/)를 거쳐 이용자의 다른 기기에도 놓인다.

| 문제 | 암호 | 암호 + 인증번호 | 패스키 |
| --- | --- | --- | --- |
| **무차별 대입** | 길이와 재시도 제한에 의존 | 대부분 막음 | 서버를 상대로 추측할 암호가 없음 |
| **다른 서비스의 유출** | 재사용하면 뚫림 | 대부분 막음 | 서비스마다 키가 다름 |
| **서버 유출** | 해시를 대입해 풀 수 있음 | 암호는 여전히 풀릴 수 있음 | 공개 키만으로는 로그인할 수 없음 |
| **가짜 사이트** | 막지 못함 | 실시간으로 중계하면 뚫림 | 주소가 다르면 동작하지 않음 |
| **외우기와 바꾸기** | 이용자의 몫 | 이용자의 몫에 한 단계 추가 | 필요 없음 |

안전하면서 편하기까지 하다는 점이 중요하다. 보안은 대개 불편을 더하는데 패스키는 반대다. FIDO 얼라이언스의 [2026년 10월 조사](https://fidoalliance.org/passkey-index-2026/)에서 로그인 성공률은 패스키가 93%, 기존 MFA가 78%였고, 로그인 시간은 평균 27초 짧았다. 전체 로그인 성공의 36%가 이미 패스키였다. 패스키를 보급하는 단체의 조사라는 점은 감안해야 한다.

패스키와 MFA는 서로 다른 선택지가 아니다. FIDO 얼라이언스는 지문이나 기기 암호로 [이용자를 확인한 패스키는 그 자체로 여러 인증 요소를 쓴다](https://fidoalliance.org/passkeys/)고 설명한다. 가진 기기와 신체 정보(또는 아는 것)를 함께 쓰기 때문이다. 다만 이를 MFA로 명시하지 않은 규정도 있어서, 규제를 받는 서비스라면 확인이 필요하다.

그래서 순서는 이렇게 정리할 수 있다. **이용자를 확인하는 패스키를 먼저 제공하고, 어렵다면 암호에 MFA를 더하고, 암호만 쓰는 것은 마지막 선택이다.** 물론 패스키가 모든 공격을 막지는 않는다. 로그인한 뒤의 세션을 훔치는 공격, 계정 복구 절차를 노리는 공격, 남겨 둔 암호 로그인은 그대로 남는다. 이 문제는 뒤에서 다시 다룬다.

## 그런데 왜 아직도 특수문자를 요구할까

2022년 프린스턴대 연구진이 인기 웹사이트 120곳을 조사했더니 [모범 사례를 모두 따른 곳은 13%](https://www.usenix.org/conference/soups2022/presentation/lee)였다. 45%는 여전히 특정 문자 종류를 요구했고, 75%는 가장 흔한 암호조차 막지 않았다.

찾아보니 규칙을 바꾸기 어려운 이유도 있었다. 기준마다 내용이 다르고, 지켜야 하는 정도도 다르다.

| 기준 | 성격 | 암호에 요구하는 것 |
| --- | --- | --- |
| 개인정보 고시, 전자금융감독규정 | 적용 대상에게 **의무** | 앞에서 본 대로 글자 수와 조합은 정하지 않음. 금융은 직원 인증수단의 주기적 변경을 관리방안에 포함 |
| ISMS-P | 인증을 받을 때의 **심사 기준** | 해설은 [2종류 이상을 섞은 8자 이상을 예로 들고, 이전 암호의 재사용을 막으라고](https://itwiki.kr/w/ISMS-P_%EC%9D%B8%EC%A6%9D_%EA%B8%B0%EC%A4%80_2.5.4.%EB%B9%84%EB%B0%80%EB%B2%88%ED%98%B8_%EA%B4%80%EB%A6%AC) 함. 변경 주기는 위험평가로 스스로 정함 |
| 개인정보보호위원회 안내서 (2024년 10월) | 고시를 설명하는 **안내서** | [직원 행동수칙 예시](https://business.cch.com/CybersecurityPrivacy/KoreanGuidetotheStandardsforEnsuringtheSafetyofPersonalInformationOctober2024.pdf)에 대소문자, 숫자, 특수기호를 활용한 8자 이상과 주기적 변경이 남아 있음 |
| PCI DSS 4.0.1 | 카드 결제 정보를 다루는 곳의 **업계 기준** | [숫자와 영문자를 섞은 12자 이상, 시스템이 12자를 지원하지 못하면 8자 이상](https://withpci.pages.dev/requirements/8/8.3/8.3.6). 암호만으로 로그인하면 [90일마다 바꾸거나 계정의 위험을 실시간으로 분석](https://startwithidentity.com/answers/what-password-length-does-pci-dss-4-0-1-require/) |
| NIST SP 800-63B-4 | **미국 연방기관** 중심. 민간은 자발적 적용 | 조합과 정기 변경을 강제하지 않음 |

PCI DSS의 글자 수 요구가 모든 계정에 적용되는 것도 아니다. 거래할 때 카드 번호를 한 번에 하나만 보는 매장 단말기 계정 등은 예외다.

담당자에게는 예전 규칙을 두는 편이 심사에서 설명하기 쉬울 것이다. 그 비용은 이용자가 낸다.

## AI 시대에 고민해야 할 포인트

지금까지의 이야기는 사람이 암호를 만들고 사람이 입력한다는 것을 전제로 한다. AI는 이 전제를 흔들고 있다.

### 1. AI는 사람이 만드는 암호를 더 잘 예측한다

AI용 반도체가 암호를 순식간에 풀 것 같지만 아직은 아니다. Hive Systems의 측정에서 3만 달러짜리 AI용 GPU H200은 [암호 크래킹에서 게임용 RTX 5090과 비슷하거나 더 느렸다](https://www.hivesystems.com/blog/are-your-passwords-in-the-green).

달라진 것은 추측의 질이다. 2025년에 발표된 PassLLM은 이름이나 생일 같은 개인정보를 주면 [일반 이용자의 12.5~31.6%를 100번 안에](https://www.usenix.org/conference/usenixsecurity25/presentation/zou-yunkai) 맞혔다. 과거에 유출된 데이터로 학습하고 시험한 연구실 실험이라, 실제 서비스에서 계정이 그만큼 뚫린다는 뜻은 아니다. 그래도 방향은 분명하다.

NIST가 정한 연속 실패의 상한이 바로 100번이다. 여기까지 허용하라는 권장값이 아니라 넘으면 안 되는 한도이고, 더 낮춰도 된다. 이용자의 이름과 생일이 우리 서비스에 저장돼 있다면, 그 정보가 들어간 암호를 막고 있는지와 실패를 몇 번까지 허용하는지부터 확인할 일이다.

### 2. LLM이 지어낸 문자열은 무작위 암호가 아니다

보안 회사 Irregular가 Claude Opus 4.6에 암호를 50번 요청했더니 [서로 다른 암호는 30개뿐이었고, 같은 문자열이 18번 반복됐다](https://www.techspot.com/news/111392-ai-generated-passwords-surprisingly-easy-to-crack-researchers-find.html). 문자 70종에서 고르게 무작위로 뽑은 16자라면 약 98비트의 무작위성을 갖는다. LLM이 만든 16자의 [추정치는 27비트](https://gizmodo.com/ai-generated-passwords-are-apparently-quite-easy-to-crack-2000723660)였다. 대소문자와 특수문자가 골고루 섞여 있어 조합 규칙은 가볍게 통과한다. 복잡해 보이는 것과 예측하기 어려운 것이 다르다는 좋은 예다.

AI를 쓰면 무조건 위험하다는 말은 아니다. AI가 운영체제의 암호학적 난수 생성기나 암호 관리자를 호출하는 코드를 실행했다면 결과는 그 생성기의 품질을 따른다. 문제는 모델이 글을 쓰듯 문자열을 직접 지어낼 때다. **LLM이 직접 생성한 문자열을 안전한 무작위 암호로 간주해서는 안 된다.**

코딩을 AI에 맡기면 이 차이를 놓치기 쉽다. GitGuardian은 2025년 11월부터 2026년 3월까지 GitHub에서 [AI가 만든 것으로 보이는 암호 2만 8천 개](https://dev.to/gitguardian/the-bot-left-a-fingerprint-detecting-and-attributing-llm-generated-passwords-578a)를 찾았다. AI가 작성한 설정 파일에 암호가 있다면 무엇이 그 값을 만들었는지 확인해야 한다.

### 3. 암호를 쓰는 주체가 사람만은 아니다

AI 에이전트에게 일을 시키려면 암호나 API 키를 건네야 할 때가 있다. 에이전트는 15자를 외우는 데 어려움이 없지만, 받은 암호를 어디에 남길지는 알기 어렵다. Anthropic의 [2026년 9월 위협 보고서](https://www.anthropic.com/threat-intelligence-report-september-2026)에는 안드로이드 앱 180만 개를 내려받아 코드에 박힌 비밀 정보를 찾은 공격자도 나온다.

여기서는 사람의 암호와 반대로 생각해야 한다. 사람에게는 정기 만료가 해롭지만, 기계는 새 값을 받아도 불편하지 않고 뻔하게 고쳐 쓰지도 않는다. 그래서 에이전트에게는 내 암호 대신 **권한이 좁고 금방 만료되는 토큰**을 주는 편이 맞다.

### 4. 암호를 없애도 뒷문은 남는다

AI가 그럴듯한 가짜 화면과 메시지를 싸게 만들수록 피싱에 약한 암호의 한계는 커진다. NIST도 [암호와 일회용 인증번호는 피싱을 막지 못한다](https://pages.nist.gov/800-63-4/sp800-63b/authenticators)고 분명히 적었다. 패스키가 [50억 개](https://fidoalliance.org/fido-alliance-reports-accelerating-global-passkey-adoption-on-world-passkey-day-2026/)까지 늘어난 것은 반가운 일이다.

하지만 패스키를 넣고 암호 로그인을 그대로 두면 공격자는 약한 쪽으로 간다. [문자 인증으로 되돌리게 하거나 계정 복구 절차를 노리는 공격](https://thehackernews.com/2025/10/how-attackers-bypass-synced-passkeys.html)이 이미 알려져 있다.

내가 가장 어렵다고 보는 것은 복구다. 휴대폰을 잃어버린 이용자를 무엇으로 확인할 것인가? 상담원은 AI가 흉내 낸 목소리를 구별할 수 있는가? 패스키를 등록한 이용자의 암호 로그인을 언제 끌지도 함께 정해야 한다.

## 결론: 제품과 서비스에서 암호는 이렇게 해야 한다

NIST 4차 개정판을 뼈대로 하고, 앞의 연구와 사고, AI 시대의 고민을 반영해 정리했다. NIST의 요구를 그대로 옮긴 표가 아니라 내 제안이다.

| 항목 | 이렇게 한다 | 하지 않는다 |
| --- | --- | --- |
| **길이** | 암호만 쓰면 15자 이상. MFA와 함께 쓰더라도 8자보다 짧게는 받지 않기. 최대 길이는 64자 이상 허용 | 16자나 20자에서 자르기 |
| **조합** | 한글과 공백을 포함해 모든 문자를 허용 | 대문자, 숫자, 특수문자 강제 |
| **차단 목록** | 흔한 암호, 유출된 암호, 서비스 이름이나 아이디를 기반으로 쉽게 추측할 수 있는 암호를 차단하고 그 이유를 알려 주기 | 형식만 맞으면 통과 |
| **변경** | 유출이 확인되거나 의심될 때 바로 변경 | 90일마다 변경 |
| **이전 암호** | 유출된 암호와 그 변형을 차단. 변형은 변경하는 순간에 비교 | 비교하려고 이전 암호를 평문이나 복호화할 수 있게 보관 |
| **입력** | 붙여넣기, 암호 관리자, 입력한 암호 보기 허용 | 붙여넣기 막기, 암호 힌트와 보안 질문 |
| **재시도** | 틀릴수록 오래 기다리게 하고, 익숙한 기기는 따로 세되 계정 전체 한도도 두기. 여러 계정에 걸친 대량 시도도 탐지 | 몇 번 틀리면 계정을 영구히 잠그기 |
| **저장** | 솔트와 [Argon2id](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html) 같은 암호 저장용 해시 함수 | 평문, 빠른 해시, 복호화할 수 있는 암호화 |
| **대안** | 패스키를 먼저 권하고, 암호에는 MFA를 더하기 | 암호 하나에 모든 것을 맡기기 |
| **복구** | 로그인만큼 엄격하게 본인을 확인하고, 복구한 사실을 주인에게 알리기 | 문자 한 통으로 암호와 패스키를 모두 초기화 |
| **기계의 인증** | AI 에이전트와 코드에는 권한이 좁고 금방 만료되는 토큰을 주기 | 사람의 암호를 나눠 쓰거나 코드에 적어 두기 |

개발할 때 놓치기 쉬운 것도 있다. 기존 시스템에 많이 쓰인 bcrypt는 보통 72바이트까지만 처리한다. UTF-8에서 한글은 한 글자가 3바이트라 24자면 한도에 닿는다. 긴 암호와 한글을 허용하려면 저장 방식부터 확인해야 한다.

법령이나 PCI DSS처럼 지켜야 할 기준이 따로 있다면 그 기준이 먼저다. 그 안에서 길이, 차단 목록, MFA를 더해 실제 안전을 높일 수 있다.

이용자라면 네 가지만 기억하면 된다. **패스키나 MFA를 켤 수 있으면 켠다. 암호 관리자로 서비스마다 다른 긴 암호를 만든다. 직접 외울 암호는 관련 없는 단어를 여러 개 이어 길게 만든다. 유출 소식을 들으면 그때 바꾼다.**

## 사람의 부담을 시스템으로 옮기기

40년 동안 가이드는 사람에게 더 많은 것을 요구하다가 방향을 바꿨다. 외우고, 섞고, 바꾸는 부담을 덜어 주고 그 일을 시스템이 맡으라는 쪽이다. AI 시대에는 이 방향이 더 중요해진다. 사람이 만든 규칙적인 암호는 AI가 흉내 내기 좋은 대상이기 때문이다. 더 복잡한 암호가 답은 아니다.

여러분의 서비스는 이용자에게 특수문자를 요구하는 대신, 무엇을 책임지고 있는가?

## 출처

2026년 12월 31일과 2027년 1월 1일에 확인했다. NIST 문서와 현행 전자금융감독규정, 개인정보의 안전성 확보조치 기준은 원문을 확인했다. KISA 안내서 2019년 개정판, ISMS-P 해설, PCI DSS, Irregular의 실험은 원문을 열지 못해 이를 소개한 글과 기사를 참고했다. 규정을 적용할 때는 원문을 확인해야 한다.

### 가이드와 규정

- NIST: [SP 800-63B-4](https://pages.nist.gov/800-63-4/sp800-63b/authenticators), [암호 강도 부록](https://pages.nist.gov/800-63-4/sp800-63b/passwords), [SP 800-63B 3차 개정판](https://pages.nist.gov/800-63-3/sp800-63b.html), [FIPS 112](https://nvlpubs.nist.gov/nistpubs/Legacy/FIPS/fipspub112.pdf)
- 2003년 NIST 부록: [Fortune](https://fortune.com/2017/08/07/password-recommendation-special-characters/), [Sophos](https://news.sophos.com/en-us/2017/08/11/why-nists-bill-burr-shouldnt-regret-his-2003-password-advice/)
- 영국 NCSC: [정기 변경의 문제](https://www.ncsc.gov.uk/blog-post/problems-forcing-regular-password-expiry), [암호 정책 안내](https://www.ncsc.gov.uk/collection/passwords/updating-your-approach), [패스키 권고](https://www.ncsc.gov.uk/news/ncsc-leave-passwords-in-the-past-passkeys-are-the-future)
- [마이크로소프트 윈도 10 1903 보안 기준](https://learn.microsoft.com/en-us/archive/blogs/secguide/security-baseline-final-for-windows-10-v1903-and-windows-server-v1903), [OWASP 암호 저장 안내](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html)
- KISA 안내서: [ZDNet Korea, 2018](https://zdnet.co.kr/view/?no=20181106144404), [슬로우뉴스, 2025](https://slownews.kr/141382)
- 국가법령정보센터: [전자금융감독규정](https://www.law.go.kr/행정규칙/전자금융감독규정) (금융위원회고시 제2026-56호), [개인정보의 안전성 확보조치 기준](https://www.law.go.kr/행정규칙/개인정보의안전성확보조치기준) (개인정보보호위원회고시 제2026-9호)
- PCI DSS 8.3.6: [요구사항 소개](https://withpci.pages.dev/requirements/8/8.3/8.3.6)
- [개인정보의 안전성 확보조치 기준 안내서](https://business.cch.com/CybersecurityPrivacy/KoreanGuidetotheStandardsforEnsuringtheSafetyofPersonalInformationOctober2024.pdf) (개인정보보호위원회, 2024년 10월)

### 재시도 제한

- [애플 플랫폼 보안: 암호](https://support.apple.com/guide/security/sec20230a10d/web), [Microsoft Entra 스마트 잠금](https://learn.microsoft.com/en-us/entra/identity/authentication/howto-password-smart-lockout)
- OWASP: [인증 안내](https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html), [기기 쿠키](https://community.owasp.org/Slow_Down_Online_Guessing_Attacks_with_Device_Cookies)
- TENEX: [암호 추측 버그](https://www.sjoerdlangkemper.nl/2016/11/01/tenex-password-bug/), [Hints for Computer System Design](https://www.microsoft.com/en-us/research/wp-content/uploads/2016/02/acrobat-17.pdf) (Lampson, 1983)
- [미국 국방부 암호 관리 지침 CSC-STD-002-85](https://irp.fas.org/nsa/rainbow/std002.htm) (1985)
- 특허: [US5559505](https://uspto.report/patent/grant/5559505) (브루스 맥네어, 1992년 최초 출원)

### MFA와 패스키

- [How effective is multifactor authentication at deterring cyberattacks?](https://arxiv.org/abs/2305.00945) (Microsoft, 2023), [구글의 계정 탈취 방지 연구](https://security.googleblog.com/2019/05/new-research-how-effective-is-basic.html) (2019)
- [Cloudflare의 피싱 공격 분석](https://blog.cloudflare.com/2022-07-sms-phishing-attacks) (2022)
- [애플, 구글, 마이크로소프트의 공동 발표](https://www.apple.com/newsroom/2022/05/apple-google-and-microsoft-commit-to-expanded-support-for-fido-standard/) (2022), [애플의 패스키 보안 설명](https://support.apple.com/en-us/102195)
- FIDO 얼라이언스: [패스키 설명](https://fidoalliance.org/passkeys/), [Passkey Index 2026](https://fidoalliance.org/passkey-index-2026/), [2026년 패스키 현황](https://fidoalliance.org/fido-alliance-reports-accelerating-global-passkey-adoption-on-world-passkey-day-2026/)

### 연구와 조사

- [Testing Metrics for Password Creation Policies](https://web.cs.wpi.edu/~cshue/archived/2012_s_cs525/papers/passwords_revealed-weir.pdf) (Weir 외, 2010)
- [The Security of Modern Password Expiration](https://www.cs.unc.edu/~fabian/papers/PasswordExpire.pdf) (Zhang 외, 2010)
- [Can Long Passwords Be Secure and Usable?](https://www.andrew.cmu.edu/user/nicolasc/publications/S+-CHI14.pdf) (Shay 외, 2014)
- [The Tangled Web of Password Reuse](https://www.ndss-symposium.org/ndss2014/tangled-web-password-reuse) (Das 외, 2014)
- [User Behaviors and Attitudes Under Password Expiration Policies](https://users.ece.cmu.edu/~lbauer/papers/2018/soups2018-expiration.pdf) (Habib 외, 2018)
- [Password policies of most top websites fail to follow best practices](https://www.usenix.org/conference/soups2022/presentation/lee) (Lee 외, 2022)
- [Password Guessing Using Large Language Models](https://www.usenix.org/conference/usenixsecurity25/presentation/zou-yunkai) (Zou 외, 2025)
- [Hive Systems 2026 암호 표](https://www.hivesystems.com/blog/are-your-passwords-in-the-green). 표의 시간은 Hive의 속도로 직접 계산했고, 네 종류 8자는 문자 70종으로 계산해 Hive가 밝힌 132년과 맞췄다.
