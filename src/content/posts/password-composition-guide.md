---
title: "암호는 어떤 조합으로 만들어야 하는가"
description: "가이드에서 빠진 것은 특수문자 조합과 정기 변경이고, 길이는 오히려 늘었습니다. 1985년부터의 변천사와 연구를 정리하고, 제품과 서비스가 암호를 다루는 방법을 제안합니다."
pubDatetime: 2027-01-01T00:30:00+09:00
tags:
  - security
  - ai
---

“영문 대문자, 소문자, 숫자, 특수문자를 포함해 8자 이상 입력하세요.” 가입 화면에서 여전히 자주 만나는 문구다. 석 달이 지나면 암호를 바꾸라는 안내도 나온다.

전문 기관의 가이드를 따르는 것이 최선이지만 막상 따르기는 어렵다. 게다가 가이드는 이미 바뀌었는데 화면은 그대로인 곳이 많다. 그래서 가이드가 어떻게 바뀌었고 근거는 무엇인지 찾아봤다. 이 글에서 암호는 로그인할 때 쓰는 비밀번호를 뜻한다.

**결론부터 쓰면, 암호는 조합보다 길이다.** 길게 만들고, 서비스마다 다르게 쓰고, 유출됐을 때 바꾼다. 서비스는 빠르게 대입하지 못하도록 재시도를 제한한다. 특수문자를 강제하거나 정해진 날짜마다 바꾸게 할 이유는 없다.

## 빠진 것은 조합 규칙이고, 길이는 늘었다

미국 국립표준기술연구소(NIST)의 디지털 신원 가이드라인은 여러 나라의 암호 정책이 참고하는 문서다. 2025년에 나온 [4차 개정판](https://pages.nist.gov/800-63-4/sp800-63b/authenticators)의 요구를 네 가지로 줄이면 이렇다.

| 항목 | 2017년 3차 개정판 | 2025년 4차 개정판 |
| --- | --- | --- |
| **최소 길이** | 8자 | 암호만으로 로그인하면 **15자**, 다중 인증(MFA)과 함께 쓰면 8자 |
| **문자 조합 강제** | 하지 않는 것이 좋다 (SHOULD NOT) | **금지** (SHALL NOT) |
| **정기 변경 강제** | 하지 않는 것이 좋다 (SHOULD NOT) | **금지** (SHALL NOT) |
| **유출됐을 때** | 변경시킨다 | 변경시킨다 |

글자 수 규칙까지 사라졌다고 생각하기 쉽지만 그렇지 않다. 사라진 것은 문자의 종류를 섞으라는 규칙이다. 최소 길이는 오히려 두 배 가까이 늘었다.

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

2003년의 부록을 쓴 빌 버는 2017년 인터뷰에서 [“내가 한 일의 상당 부분을 후회한다”](https://fortune.com/2017/08/07/password-recommendation-special-characters/)고 말했다. 규칙을 만든 사람이 먼저 틀렸다고 인정한 셈이다.

국내 규정도 구체적인 숫자를 덜어 냈다.

- **개인정보:** 예전 기준은 개인정보를 다루는 직원의 암호에 [2종류 10자 또는 3종류 8자, 반기별 1회 이상 변경](https://itwiki.kr/images/2/2d/%EA%B0%9C%EC%9D%B8%EC%A0%95%EB%B3%B4%EC%9D%98_%EC%95%88%EC%A0%84%EC%84%B1_%ED%99%95%EB%B3%B4%EC%A1%B0%EC%B9%98_%EA%B8%B0%EC%A4%80(%EA%B3%A0%EC%8B%9C)_%EA%B0%9C%EC%A0%95_%EC%A0%84%ED%9B%84_%EB%8C%80%EB%B9%84%ED%91%9C.pdf)을 요구했다. 2023년 9월 개정으로 “인증수단을 안전하게 적용하고 관리하여야 한다”로 바뀌었다.
- **금융:** 예전 전자금융감독규정은 내부 직원의 암호에 [숫자, 영문자, 특수문자를 섞은 8자 이상, 분기별 1회 이상 변경](https://www.lawnb.com/Info/ContentView?sid=L006FBC03E307C6F)을 요구했다. 2025년 2월 개정으로 [쉽게 유추할 수 없는 작성규칙과 변경 절차를 스스로 세우도록](https://www.it-server-room.com/2025%EB%85%84-%EC%A0%84%EC%9E%90%EA%B8%88%EC%9C%B5%EA%B0%90%EB%8F%85%EA%B7%9C%EC%A0%95-%EB%8C%80%ED%8F%AD-%EA%B0%9C%EC%A0%95-%EC%A3%BC%EC%9A%94%EB%B3%80%EA%B2%BD%EC%82%AC%ED%95%AD/) 바뀌었다.

## 조합 규칙은 사람을 예측하기 쉽게 만든다

조합 규칙을 만나면 사람은 비슷하게 행동한다. 첫 글자를 대문자로 바꾸고, 끝에 1을 붙이고, 그래도 안 되면 느낌표를 붙인다. `password`는 `Password1!`이 된다. 규칙은 통과하지만 공격자도 이 순서를 안다.

2010년 플로리다 주립대 등의 연구진이 [실제로 유출된 암호를 분석한 결과](https://web.cs.wpi.edu/~cshue/archived/2012_s_cs525/papers/passwords_revealed-weir.pdf)도 그랬다. 숫자와 다른 문자를 섞은 7자 이상의 암호 가운데 77%가 숫자를 맨 뒤에 붙였다. 단어 끝에 `1` 하나만 붙여 보는 공격으로도 11%가 뚫렸다.

길이의 효과는 카네기멜런대의 [2014년 실험](https://www.andrew.cmu.edu/user/nicolasc/publications/S+-CHI14.pdf)에서 볼 수 있다. 정책마다 약 1,000명에게 암호를 만들게 하고 약 1조 번까지 추측했다.

![암호 정책별로 뚫린 비율 막대그래프. 8자에 4종류 조합과 사전 검사는 23.5%, 12자 이상은 24.5%, 12자에 3종류 조합은 16.0%, 16자 이상은 12.4%, 16자에 단어 두 개 이상은 6.6%, 16자에 3종류 조합은 1.4%](/assets/images/password-policy-cracked.svg)

이 결과에는 눈여겨볼 점이 세 가지 있다.

1. **조합 없는 16자가 4종류를 섞은 8자보다 강했다.** 뚫린 비율이 절반 수준이다.
2. **길이와 조합을 함께 요구하면 가장 강했다.** 대신 16자에 3종류를 섞게 하자 만들기도, 기억하기도, 입력하기도 가장 힘들어했다. 조합이 쓸모없는 것이 아니라 얻는 것에 비해 비싸다.
3. **길이만 늘린다고 끝나지 않는다.** 추측을 100만 번으로 제한하면 16자는 5.2%, 4종류를 섞은 8자는 0.6%가 뚫렸다. 길어도 뻔한 암호가 있다는 뜻이다. 그래서 NIST는 흔하거나 유출된 암호를 막는 **차단 목록**을 함께 요구한다.

사람이 고르지 않고 무작위로 만든 암호라면 계산은 더 분명하다. 아래는 암호를 bcrypt(작업 계수 10)로 저장한 서비스가 유출됐을 때, 모든 경우를 시험하는 데 걸리는 시간이다. 속도는 [Hive Systems가 2026년에 RTX 5090 16장으로 측정한 값](https://www.hivesystems.com/blog/are-your-passwords-in-the-green)인 초당 138,675회를 썼다.

| 무작위 암호 | 경우의 수 | 모두 시험하는 시간 |
| --- | --- | --- |
| 소문자 8자 | 약 2,090억 | 약 17일 |
| 대소문자, 숫자, 특수문자 8자 | 약 576조 | 약 132년 |
| 소문자 12자 | 약 9.5경 | 약 2만 2천 년 |
| **소문자 15자** | 약 17해 | **약 3억 8천만 년** |

소문자만 쓴 15자는 네 종류를 섞은 8자보다 경우의 수가 약 290만 배 많다. 물론 같은 단어를 이어 붙이거나 이미 유출된 암호라면 이 계산은 의미가 없다.

## 빠른 대입을 막으면 조합은 힘을 잃는다

조합을 권한 이유는 무작위 대입 공격(브루트포스)을 막기 위해서였다. 그렇다면 거꾸로 물을 수 있다. 빠르게 대입하지 못하게 하면 조합이 필요할까?

아이폰이 좋은 예다. 암호를 틀릴수록 [기다리는 시간이 길어진다](https://support.apple.com/guide/security/sec20230a10d/web). 네 번째에 1분, 다섯 번째에 5분, 아홉 번째에는 8시간이다. 열 번을 틀리면 컴퓨터에 연결할 때까지 잠기고, 설정에 따라 데이터를 지운다. 숫자 여섯 자리는 100만 가지뿐이지만 열 번밖에 시도하지 못하면 무작위 암호를 맞힐 확률은 10만분의 1이다. 생일이나 `123456`처럼 뻔한 암호가 아니라면 말이다.

### 아이폰이 처음은 아니다

찾아보니 이 생각은 아이폰보다 30년 넘게 앞섰다.

| 연도 | 누가 | 무엇을 했나 |
| --- | --- | --- |
| 1974년 이전 | [BBN의 TENEX 운영체제](https://www.sjoerdlangkemper.nl/2016/11/01/tenex-password-bug/) | 암호가 틀리면 3초 뒤에 응답 |
| 1985 | [미국 국방부 암호 지침](https://irp.fas.org/nsa/rainbow/std002.htm) | 로그인 시도를 1초~1분에 한 번으로 제한하도록 권고 |
| 1992 | [브루스 맥네어의 특허](https://uspto.report/patent/grant/5559505) 최초 출원 (권리자 루슨트) | 암호를 틀릴수록 다음 시도까지 기다리는 시간을 늘림 |
| 1995 | [마이크로소프트 특허](https://patents.google.com/patent/US5594227) 출원 | IC 카드에서 틀린 횟수에 따라 2배씩 늘어나는 대기 시간 |
| 2006 | [레드햇 특허](https://patents.justia.com/patent/8806219) 출원 | 보안 토큰 로그인에 실패할수록 길어지는 대기 시간 |

내가 확인한 가장 이른 사례는 TENEX다. 더 앞선 것이 있을 수도 있다. 틀릴수록 더 오래 기다리게 하는 아이폰식 대기는 1992년 특허에 이미 나온다. 1990년대 특허 두 건은 출원한 지 30년이 지나 만료됐다. 애플이 이 방식 자체를 특허로 가졌다는 자료는 찾지 못했다.

아이폰에서 정말 대단한 점은 따로 있다. 암호를 **기기마다 다른 하드웨어 키와 묶어서**, 데이터를 다른 컴퓨터로 옮겨 빠르게 대입할 수 없게 했다. 대기 시간은 보안 칩이 지키므로 재시동해도 사라지지 않는다. 그래서 반드시 그 기기에서, 정해진 속도로만 시도해야 한다.

### 재시도 제한이 통하지 않는 곳이 있다

웹 서비스는 아이폰과 다르다. 공격은 두 갈래로 나뉜다.

- **로그인 화면에 대입하는 공격:** 재시도 제한이 가장 잘 듣는다. NIST도 [이런 공격은 시도 속도를 제한해 막을 수 있다](https://pages.nist.gov/800-63-4/sp800-63b/passwords)고 설명한다.
- **유출된 해시에 대입하는 공격:** 서버의 암호 저장소가 통째로 유출되면 공격자는 자기 컴퓨터에서 대입한다. 로그인 화면을 거치지 않으니 재시도 제한이 없다. 이때는 암호의 길이와 느린 해시가 버텨 준다.

앞에서 본 1조 번의 추측과 132년이라는 계산은 두 번째 경우다. 그래서 **재시도 제한은 특수문자를 없앨 근거가 되지만, 길이까지 없앨 근거는 되지 않는다.**

### 남의 계정을 일부러 잠그면 어떻게 할까

재시도 제한에는 부작용이 있다. 아이디만 알면 누구나 일부러 틀려서 남의 계정을 잠글 수 있다. 아이폰은 기기를 손에 쥐어야 시도할 수 있지만, 웹 로그인은 지구 반대편에서도 할 수 있다. 보안 장치가 서비스 거부 공격의 도구가 되는 셈이다.

핵심은 **계정을 잠그지 말고 의심스러운 시도를 잠그는 것**이다.

1. **익숙한 기기와 낯선 기기를 따로 센다.** 마이크로소프트 Entra는 [익숙한 위치와 낯선 위치의 실패 횟수를 따로 관리](https://learn.microsoft.com/en-us/entra/identity/authentication/howto-password-smart-lockout)한다. OWASP는 로그인에 성공한 기기에 쿠키를 심어 [따로 세는 방법](https://community.owasp.org/Slow_Down_Online_Guessing_Attacks_with_Device_Cookies)을 소개한다. 공격자가 낯선 기기에서 아무리 틀려도 주인은 쓰던 기기로 들어온다.
2. **영구 잠금 대신 점점 길게 기다리게 한다.** NIST는 [30초에서 1시간까지 늘리는 방식](https://pages.nist.gov/800-63-4/sp800-63b/authenticators)을 예로 든다. 봇인지 확인하는 절차와 접속 위치 같은 위험 신호도 함께 쓴다.
3. **같은 오답은 한 번만 센다.** 예전 암호가 저장된 앱이 계속 접속을 시도해도 주인이 잠기지 않는다. Entra와 아이폰이 모두 이렇게 한다.
4. **잠겨도 들어올 문을 남긴다.** OWASP는 계정이 잠긴 동안에도 [암호 찾기로 로그인할 수 있게](https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html) 하라고 권한다.
5. **암호가 없는 길을 둔다.** 패스키는 암호 실패 횟수와 따로 관리할 수 있다. 암호 로그인이 막혀도 주인은 패스키로 들어온다.

그래도 빈틈은 남는다. 주인이 새 휴대폰으로 처음 접속하는 순간에는 공격자와 똑같이 낯선 기기다. 그래서 4번과 5번이 필요하다.

## 정기 변경은 다음 암호를 알려 준다

정기 변경은 훔친 암호를 쓸 수 있는 기간을 줄이자는 생각이었다. 문제는 사람이 새 암호를 만들지 않고 이전 암호를 고친다는 데 있다.

- 노스캐롤라이나대 연구진은 정기 변경을 적용한 7,700여 개 계정의 암호 이력을 분석했다. [이전 암호를 알면 41%는 3초 안에 다음 암호를 알아낼 수 있었다](https://www.cs.unc.edu/~fabian/papers/PasswordExpire.pdf). 온라인에서도 계정의 17%는 다섯 번 안에 뚫렸다.
- 2018년 [직장인 설문](https://users.ece.cmu.edu/~lbauer/papers/2018/soups2018-expiration.pdf)에서는 356명 가운데 67%가 마지막으로 바꾼 암호를 이전 암호를 고쳐 만들었다고 답했다.

흥미롭게도 같은 연구에서 응답자의 82%는 자주 바꾸면 침입이 줄어든다고 믿었다. 정기 변경은 안전해졌다는 느낌은 주지만, 공격자가 이미 이전 암호를 가졌다면 막는 힘이 약하다.

그렇다고 바꾸지 않아도 된다는 말은 아니다. **유출됐거나 유출이 의심되면 바로, 이전과 전혀 다른 암호로 바꿔야 한다.** 날짜가 아니라 사건이 기준이다.

## 재사용에는 두 종류가 있다

### 이전에 쓴 암호로 돌아가기

많은 서비스가 최근에 쓴 암호를 다시 쓰지 못하게 한다. 이 규칙은 정기 변경의 짝이다. 바꾸라고 했더니 원래 암호로 되돌아가는 것을 막으려고 생겼다.

NIST 4차 개정판의 암호 항목에는 이력 검사 요구가 없다. 정기 변경을 없애면 이력 검사의 쓸모도 크게 줄어든다는 것이 내 생각이다. 남겨야 할 것은 하나다. **유출돼서 바꾼 암호와, 그것을 조금 고친 암호로는 돌아가지 못하게 해야 한다.**

### 여러 서비스에서 같은 암호 쓰기

더 위험한 것은 이쪽이다. 2014년 연구는 [사용자의 43~51%가 여러 사이트에서 같은 암호를 쓴다](https://www.ndss-symposium.org/ndss2014/tangled-web-password-reuse)고 추정했다. 한 곳에서 유출되면 공격자는 그 아이디와 암호를 다른 서비스에 그대로 넣어 본다. 이것을 크리덴셜 스터핑이라고 한다. 이때는 30자짜리 암호도 소용이 없다.

국내에서도 큰 사고가 있었다. GS리테일은 2024년 6월부터 2025년 2월까지 이 공격으로 [약 166만 명의 개인정보가 유출돼 과징금 128억 3,600만 원](https://zdnet.co.kr/view/?no=20260831091556)을 부과받았다. 개인정보보호위원회가 지적한 것은 이용자의 암호 습관이 아니었다. 같은 IP에서 짧은 시간에 대량 로그인이 일어나는데도 탐지하고 차단하지 못한 서비스의 책임이었다.

## 잘 만든 암호도 막지 못해서 MFA와 패스키가 나왔다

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

### 패스키: 훔칠 비밀을 없애기

보안 키는 안전하지만 따로 사서 들고 다녀야 한다. 이 원리를 누구나 가진 휴대폰과 컴퓨터로 옮긴 것이 패스키다. 2022년 5월 애플, 구글, 마이크로소프트가 [지원을 함께 넓히기로](https://www.apple.com/newsroom/2022/05/apple-google-and-microsoft-commit-to-expanded-support-for-fido-standard/) 하면서 빠르게 퍼졌다. 이들은 암호에만 의존하는 인증을 웹의 가장 큰 보안 문제 중 하나로 꼽았다.

기기는 서비스마다 열쇠 한 쌍을 만든다. [개인 키는 이용자 쪽에 남고 서버에는 공개 키만](https://support.apple.com/en-us/102195) 저장한다. 로그인할 때는 지문이나 얼굴, 기기 암호로 잠금을 풀면 기기가 대신 서명한다. 이 글에서 다룬 문제가 여기서 한꺼번에 풀린다.

| 문제 | 암호 | 암호 + 인증번호 | 패스키 |
| --- | --- | --- | --- |
| **무작위 대입** | 길이와 재시도 제한에 의존 | 대부분 막음 | 추측할 암호가 없음 |
| **다른 서비스의 유출** | 재사용하면 뚫림 | 대부분 막음 | 서비스마다 열쇠가 다름 |
| **서버 유출** | 해시를 대입해 풀 수 있음 | 암호는 여전히 풀릴 수 있음 | 공개 키만으로는 로그인할 수 없음 |
| **가짜 사이트** | 막지 못함 | 실시간으로 중계하면 뚫림 | 주소가 다르면 동작하지 않음 |
| **외우기와 바꾸기** | 이용자의 몫 | 이용자의 몫에 한 단계 추가 | 필요 없음 |

안전하면서 편하기까지 하다는 점이 중요하다. 보안은 대개 불편을 더하는데 패스키는 반대다. FIDO 얼라이언스의 [2026년 10월 조사](https://fidoalliance.org/passkey-index-2026/)에서 로그인 성공률은 패스키가 93%, 기존 MFA가 78%였고, 로그인 시간은 평균 27초 짧았다. 전체 로그인 성공의 36%가 이미 패스키였다. 패스키를 보급하는 단체의 조사라는 점은 감안해야 한다.

그래서 순서는 이렇게 정리할 수 있다. **패스키를 먼저 제공하고, 어렵다면 암호에 MFA를 더하고, 암호만 쓰는 것은 마지막 선택이다.** 물론 패스키에도 약점은 있다. 기기를 잃어버렸을 때의 복구와 남겨 둔 암호 로그인이다. 이 문제는 뒤에서 다시 다룬다.

## 그런데 왜 아직도 특수문자를 요구할까

2022년 프린스턴대 연구진이 인기 웹사이트 120곳을 조사했더니 [모범 사례를 모두 따른 곳은 13%](https://www.usenix.org/conference/soups2022/presentation/lee)였다. 45%는 여전히 특정 문자 종류를 요구했고, 75%는 가장 흔한 암호조차 막지 않았다.

찾아보니 규칙을 바꾸기 어려운 이유도 있었다. 기준끼리 서로 다르다.

- **PCI DSS 4.0.1 (카드 결제):** [숫자와 영문자를 섞은 12자 이상](https://startwithidentity.com/answers/what-password-length-does-pci-dss-4-0-1-require/)을 요구한다. 암호만으로 로그인하면 90일마다 바꾸거나 계정의 위험을 실시간으로 분석해야 한다.
- **ISMS-P (국내 보안 인증):** 해설은 [2종류 이상을 섞은 8자 이상을 예로 들고 이전 암호의 재사용을 막으라고](https://itwiki.kr/w/ISMS-P_%EC%9D%B8%EC%A6%9D_%EA%B8%B0%EC%A4%80_2.5.4.%EB%B9%84%EB%B0%80%EB%B2%88%ED%98%B8_%EA%B4%80%EB%A6%AC) 한다. 변경 주기는 위험평가를 거쳐 스스로 정하게 한다.
- **개인정보보호위원회 안내서 (2024년 10월):** 고시에서는 숫자가 빠졌지만, 안내서에 실린 [직원 행동수칙 예시](https://business.cch.com/CybersecurityPrivacy/KoreanGuidetotheStandardsforEnsuringtheSafetyofPersonalInformationOctober2024.pdf)에는 대소문자, 숫자, 특수기호를 활용한 8자 이상과 주기적 변경이 그대로 남아 있다.

담당자에게는 예전 규칙을 두는 편이 심사에서 설명하기 쉽다. 그 비용은 이용자가 낸다.

## 결론: 제품과 서비스에서 암호는 이렇게 해야 한다

NIST 4차 개정판을 뼈대로 하고, 앞의 연구와 사고를 반영해 정리했다.

| 항목 | 이렇게 한다 | 하지 않는다 |
| --- | --- | --- |
| **길이** | 암호만 쓰면 15자 이상, 다중 인증과 함께면 8자 이상. 최대 길이는 64자 이상 허용 | 16자나 20자에서 자르기 |
| **조합** | 한글과 공백을 포함해 모든 문자를 허용 | 대문자, 숫자, 특수문자 강제 |
| **차단 목록** | 흔한 암호, 유출된 암호, 서비스 이름과 아이디를 막고 이유를 알려 주기 | 형식만 맞으면 통과 |
| **변경** | 유출이 확인되거나 의심될 때 바로 변경 | 90일마다 변경 |
| **이전 암호** | 유출된 암호와 그 변형을 차단 | 이력 검사를 정기 변경의 근거로 삼기 |
| **입력** | 붙여넣기, 암호 관리자, 입력한 암호 보기 허용 | 붙여넣기 막기, 암호 힌트와 보안 질문 |
| **재시도** | 틀릴수록 오래 기다리게 하고, 익숙한 기기는 따로 세기. 여러 계정에 걸친 대량 시도도 탐지 | 몇 번 틀리면 계정을 영구히 잠그기 |
| **저장** | 솔트와 [Argon2id](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html) 같은 느린 해시 | 평문, 빠른 해시, 복호화할 수 있는 암호화 |
| **대안** | 패스키를 먼저 권하고, 암호에는 MFA를 더하기 | 암호 하나에 모든 것을 맡기기 |

개발할 때 놓치기 쉬운 것도 있다. 기존 시스템에 많이 쓰인 bcrypt는 보통 72바이트까지만 처리한다. UTF-8에서 한글은 한 글자가 3바이트라 24자면 한도에 닿는다. 긴 암호와 한글을 허용하려면 저장 방식부터 확인해야 한다.

PCI DSS처럼 지켜야 할 기준이 따로 있다면 그 기준이 먼저다. 그래도 최소한만 맞추고 나머지는 길이, 차단 목록, 다중 인증으로 채울 수 있다.

이용자라면 네 가지만 기억하면 된다. **패스키나 MFA를 켤 수 있으면 켠다. 암호 관리자로 서비스마다 다른 긴 암호를 만든다. 직접 외울 암호는 관련 없는 단어를 여러 개 이어 길게 만든다. 유출 소식을 들으면 그때 바꾼다.**

## AI 시대에 고민해야 할 포인트

지금까지의 결론은 사람이 암호를 만들고 사람이 입력한다는 것을 전제로 한다. AI는 이 전제를 흔들고 있다.

### 1. AI는 해시보다 사람을 잘 푼다

AI용 반도체가 암호를 순식간에 풀 것 같지만 아직은 아니다. Hive Systems의 측정에서 3만 달러짜리 AI용 GPU H200은 [암호 해독에서 게임용 RTX 5090과 비슷하거나 더 느렸다](https://www.hivesystems.com/blog/are-your-passwords-in-the-green).

달라진 것은 추측의 질이다. 2025년에 발표된 PassLLM은 이름이나 생일 같은 개인정보를 주면 [일반 이용자의 12.5~31.6%를 100번 안에](https://www.usenix.org/conference/usenixsecurity25/presentation/zou-yunkai) 맞혔다. 100번은 NIST가 허용하는 연속 로그인 실패의 상한이기도 하다.

**고민할 점:** 우리 서비스의 실패 허용 횟수는 여전히 안전한가? 이용자의 이름과 생일이 들어간 암호를 막고 있는가?

### 2. AI에게 암호를 만들어 달라고 하면 안 된다

보안 회사 Irregular가 Claude Opus 4.6에 암호를 50번 요청했더니 [서로 다른 암호는 30개뿐이었고, 같은 문자열이 18번 반복됐다](https://www.techspot.com/news/111392-ai-generated-passwords-surprisingly-easy-to-crack-researchers-find.html). 16자 암호의 무작위성은 98비트쯤 되어야 하는데 [추정치는 27비트](https://gizmodo.com/ai-generated-passwords-are-apparently-quite-easy-to-crack-2000723660)였다. 대소문자와 특수문자가 골고루 섞여 있어 조합 규칙은 가볍게 통과한다.

코딩을 AI에 맡기는 시대라 더 위험하다. GitGuardian은 2025년 11월부터 2026년 3월까지 GitHub에서 [AI가 만든 것으로 보이는 암호 2만 8천 개](https://dev.to/gitguardian/the-bot-left-a-fingerprint-detecting-and-attributing-llm-generated-passwords-578a)를 찾았다.

**고민할 점:** AI가 작성한 코드와 설정 파일의 암호는 누가 만들었는가? 암호 관리자나 운영체제의 난수 생성기를 쓰도록 정해 두었는가?

### 3. 암호를 쓰는 주체가 사람만은 아니다

Anthropic의 [2026년 9월 위협 보고서](https://www.anthropic.com/threat-intelligence-report-september-2026)에는 안드로이드 앱 180만 개를 내려받아 코드에 박힌 비밀 값을 찾은 공격자가 나온다. AI 에이전트에게 일을 시키려면 암호나 API 키를 건네야 할 때도 있다. 에이전트는 15자를 외우는 데 어려움이 없지만, 받은 암호를 어디에 남길지는 알기 어렵다.

**고민할 점:** 에이전트에게 내 암호를 주는 대신, 권한이 좁고 금방 만료되는 토큰을 줄 수 있는가? 사람의 암호에서 없앤 만료가 기계의 비밀 값에는 필요하지 않은가?

### 4. 암호를 없애도 뒷문은 남는다

AI가 그럴듯한 가짜 화면과 메시지를 싸게 만들수록 피싱에 약한 암호의 한계는 커진다. NIST도 [암호와 일회용 인증번호는 피싱을 막지 못한다](https://pages.nist.gov/800-63-4/sp800-63b/authenticators)고 분명히 적었다. 패스키가 [50억 개](https://fidoalliance.org/fido-alliance-reports-accelerating-global-passkey-adoption-on-world-passkey-day-2026/)까지 늘어난 것은 반가운 일이다.

하지만 패스키를 넣고 암호 로그인을 그대로 두면 공격자는 약한 쪽으로 간다. [문자 인증으로 되돌리게 하거나 계정 복구 절차를 노리는 공격](https://thehackernews.com/2025/10/how-attackers-bypass-synced-passkeys.html)이 이미 알려져 있다.

**고민할 점:** 패스키를 등록한 이용자의 암호 로그인은 언제 끌 것인가? 휴대폰을 잃어버린 이용자를 어떻게 확인할 것인가? 상담원은 AI가 흉내 낸 목소리를 구별할 수 있는가?

## 더 복잡한 암호가 답은 아니다

40년 동안 가이드는 사람에게 더 많은 것을 요구하다가 방향을 바꿨다. 외우고, 섞고, 바꾸는 부담을 덜어 주고 그 일을 시스템이 맡으라는 쪽이다. AI 시대에는 이 방향이 더 중요해진다. 사람이 만든 규칙적인 암호는 AI가 흉내 내기 좋은 대상이기 때문이다.

여러분의 서비스는 이용자에게 특수문자를 요구하는 대신, 무엇을 책임지고 있는가?

## 출처

2026년 12월 31일과 2027년 1월 1일에 확인했다. KISA 안내서 2019년 개정판, 2025년 개정 전자금융감독규정, ISMS-P 해설은 원문을 열지 못해 이를 소개한 글을 참고했다. PCI DSS와 Irregular의 실험도 이를 소개한 글과 기사를 참고했다. 규정을 적용할 때는 원문을 확인해야 한다.

### 가이드와 규정

- NIST: [SP 800-63B-4](https://pages.nist.gov/800-63-4/sp800-63b/authenticators), [암호 강도 부록](https://pages.nist.gov/800-63-4/sp800-63b/passwords), [SP 800-63B 3차 개정판](https://pages.nist.gov/800-63-3/sp800-63b.html), [FIPS 112](https://nvlpubs.nist.gov/nistpubs/Legacy/FIPS/fipspub112.pdf)
- 2003년 NIST 부록: [Fortune](https://fortune.com/2017/08/07/password-recommendation-special-characters/), [Sophos](https://news.sophos.com/en-us/2017/08/11/why-nists-bill-burr-shouldnt-regret-his-2003-password-advice/)
- 영국 NCSC: [정기 변경의 문제](https://www.ncsc.gov.uk/blog-post/problems-forcing-regular-password-expiry), [암호 정책 안내](https://www.ncsc.gov.uk/collection/passwords/updating-your-approach), [패스키 권고](https://www.ncsc.gov.uk/news/ncsc-leave-passwords-in-the-past-passkeys-are-the-future)
- [마이크로소프트 윈도 10 1903 보안 기준](https://learn.microsoft.com/en-us/archive/blogs/secguide/security-baseline-final-for-windows-10-v1903-and-windows-server-v1903), [OWASP 암호 저장 안내](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html)
- KISA 안내서: [ZDNet Korea, 2018](https://zdnet.co.kr/view/?no=20181106144404), [슬로우뉴스, 2025](https://slownews.kr/141382)
- [개인정보의 안전성 확보조치 기준 안내서](https://business.cch.com/CybersecurityPrivacy/KoreanGuidetotheStandardsforEnsuringtheSafetyofPersonalInformationOctober2024.pdf) (개인정보보호위원회, 2024년 10월)

### 재시도 제한

- [애플 플랫폼 보안: 암호](https://support.apple.com/guide/security/sec20230a10d/web), [Microsoft Entra 스마트 잠금](https://learn.microsoft.com/en-us/entra/identity/authentication/howto-password-smart-lockout)
- OWASP: [인증 안내](https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html), [기기 쿠키](https://community.owasp.org/Slow_Down_Online_Guessing_Attacks_with_Device_Cookies)
- TENEX: [암호 추측 버그](https://www.sjoerdlangkemper.nl/2016/11/01/tenex-password-bug/), [Hints for Computer System Design](https://www.microsoft.com/en-us/research/wp-content/uploads/2016/02/acrobat-17.pdf) (Lampson, 1983)
- [미국 국방부 암호 관리 지침 CSC-STD-002-85](https://irp.fas.org/nsa/rainbow/std002.htm) (1985)
- 특허: [US5559505](https://uspto.report/patent/grant/5559505), [US5594227](https://patents.google.com/patent/US5594227), [US8806219](https://patents.justia.com/patent/8806219)

### MFA와 패스키

- [How effective is multifactor authentication at deterring cyberattacks?](https://arxiv.org/abs/2305.00945) (Microsoft, 2023), [구글의 계정 탈취 방지 연구](https://security.googleblog.com/2019/05/new-research-how-effective-is-basic.html) (2019)
- [Cloudflare의 피싱 공격 분석](https://blog.cloudflare.com/2022-07-sms-phishing-attacks) (2022)
- [애플, 구글, 마이크로소프트의 공동 발표](https://www.apple.com/newsroom/2022/05/apple-google-and-microsoft-commit-to-expanded-support-for-fido-standard/) (2022), [애플의 패스키 보안 설명](https://support.apple.com/en-us/102195)
- FIDO 얼라이언스: [Passkey Index 2026](https://fidoalliance.org/passkey-index-2026/), [2026년 패스키 현황](https://fidoalliance.org/fido-alliance-reports-accelerating-global-passkey-adoption-on-world-passkey-day-2026/)

### 연구와 조사

- [Testing Metrics for Password Creation Policies](https://web.cs.wpi.edu/~cshue/archived/2012_s_cs525/papers/passwords_revealed-weir.pdf) (Weir 외, 2010)
- [The Security of Modern Password Expiration](https://www.cs.unc.edu/~fabian/papers/PasswordExpire.pdf) (Zhang 외, 2010)
- [Can Long Passwords Be Secure and Usable?](https://www.andrew.cmu.edu/user/nicolasc/publications/S+-CHI14.pdf) (Shay 외, 2014)
- [The Tangled Web of Password Reuse](https://www.ndss-symposium.org/ndss2014/tangled-web-password-reuse) (Das 외, 2014)
- [User Behaviors and Attitudes Under Password Expiration Policies](https://users.ece.cmu.edu/~lbauer/papers/2018/soups2018-expiration.pdf) (Habib 외, 2018)
- [Password policies of most top websites fail to follow best practices](https://www.usenix.org/conference/soups2022/presentation/lee) (Lee 외, 2022)
- [Password Guessing Using Large Language Models](https://www.usenix.org/conference/usenixsecurity25/presentation/zou-yunkai) (Zou 외, 2025)
- [Hive Systems 2026 암호 표](https://www.hivesystems.com/blog/are-your-passwords-in-the-green). 표의 시간은 Hive의 속도로 직접 계산했고, 네 종류 8자는 문자 70종으로 계산해 Hive가 밝힌 132년과 맞췄다.
