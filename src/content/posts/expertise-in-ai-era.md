---
title: "AI 시대, 학위와 특허가 증명하던 전문성은 어디로 가는가"
description: "반주기를 만들다 떠오른 질문. AI가 답을 내놓는 시대에 학위와 특허가 증명하던 전문성은 검증으로 옮겨 가고 있습니다."
pubDatetime: 2026-12-31T23:30:00+09:00
tags:
  - ai
  - music
---

노래를 부를 때 악기를 쳐 주는 반주기를 만들고 있다. AI에게 “반주기를 만들어 줘”라고 하면 만들어 주는 세상이다.

나는 개발자이고 반주기에는 문외한이다. 그래도 개발하던 방식대로 조사하고, 설계하고, 구현하고, 테스트하면서 고쳐 나가고 있다. 그러다 AI 시대의 학위에 대해 생각하게 됐다.

## 반주기 조사는 석사 과정의 서베이(문헌 조사)를 닮아 갔다

처음에는 음원과 가상악기의 차이도, 작곡 프로그램(DAW)이 완성된 곡에서 보컬과 드럼을 떼어 낸다는 것도 몰랐다. 지금은 어떤 공개 모델이 있고 성능을 무엇으로 재는지 찾아본다. 음원 분리만 해도 [공개 벤치마크 비교표](https://opencodepapers-b7572d.gitlab.io/benchmarks/music-source-separation-on-musdb18-hq.html)에서 모델에 따라 평균 성능 지표(SDR)가 4.2dB에서 약 12dB까지 벌어진다. 2026년 12월에는 [14.97dB를 기록했다는 논문](https://arxiv.org/abs/2612.27694)도 나왔다.

이 정도로 조사하고 정리하면 서베이 수준의 석사 학위는 가능하지 않을까. 이 조사로 심사를 받아 본 것은 아니니 어디까지나 내 짐작이다. 다만 비전공자가 한 분야의 지도를 그리는 데 드는 시간이 크게 줄었다는 것은 직접 겪고 있다.

## 악보 추출은 실제로 박사 논문의 주제였다

다음 목표는 영상이나 mp3에서 악보를 뽑아내는 것이다. 이미 여러 DAW가 제공하는 기능이라, 지금은 관련 오픈소스를 분석하고 있다. 찾아보니 이 주제로 받은 박사 학위가 여럿 있었다.

| 연도 | 박사 논문 | 대학 | 다룬 문제 |
| --- | --- | --- | --- |
| 2012 | Benetos | 런던 퀸메리대 | 여러 음이 겹친 음악의 자동 채보 |
| 2022 | Manilow | 노스웨스턴대 | 음원 분리와 채보를 함께 푸는 방법 |
| 2025 | Riley | 런던 퀸메리대 | 재즈 합주의 악기별 채보 |

그러다 음악 생성 AI인 Suno가 [유료 요금제](https://suno.com/pricing)에서 미디(MIDI)를 제공한다는 것을 알았다. Suno로 음악을 만들고 미디까지 받으면, 악보 추출(채보)과 음원 분리가 잘됐는지 채점할 기준으로 쓸 수 있지 않을까. 이 방법을 제대로 파고들면 박사 학위 주제도 될 수 있겠다고 생각했다.

자료를 확인하니 먼저 풀어야 할 문제가 두 가지 있었다.

1. **미디가 정답이 아닐 수 있다.** Suno 도움말은 [오디오 클립을 미디 트랙에 놓으면 음표로 옮겨 적는다](https://help.suno.com/en/articles/13670529)고 설명한다. 그렇다면 그 미디는 원본 악보보다 또 다른 AI의 채보 결과에 가깝다. 음원별로 내려받는 미디를 어떻게 만드는지는 [도움말](https://help.suno.com/en/articles/13925249)에 나와 있지 않다.
2. **약관이 막는 용도가 있다.** 2026년 9월 3일 시행된 [Suno 약관](https://suno.com/terms)은 결과물로 다른 AI 모델을 학습시키거나 구동하는 것을 금지한다. 평가에만 쓰는 것이 괜찮은지는 따로 확인해야 한다.

연구자들은 순서를 뒤집어 이 문제를 풀어 왔다. 미디를 먼저 만들고 가상악기로 연주해 음원을 만들면, 그 미디는 정확한 정답이 된다. 하지만 이 방법에도 한계가 있다.

![채보 정확도 막대그래프. 합성 데이터만 학습한 MuScriptor 1단계는 34.5점, 실제 음악을 더한 2단계는 54.4점, 강화학습을 더한 3단계는 60.4점, 기존 공개 모델 YourMT3+는 32.5점](/assets/images/expertise-muscriptor.svg)

2026년에 공개된 채보 모델 MuScriptor의 연구진은 [합성 데이터만으로는 충분하지 않다](https://arxiv.org/html/2607.08168v1)고 결론지었다. 그래서 내 질문도 바뀌었다. “AI가 만든 음악의 미디를 어디까지 정답으로 믿을 수 있는가?” AI는 반주기 코드를 써 주었지만, 이 질문은 직접 만들고 의심하는 과정에서 나온다.

소리를 다듬을 때도 그랬다. AI가 기타 소리를 녹음해 스스로 점검하고 고쳤다. 그런데 내가 들어 보니 여전히 비슷했고, 음이 올라갈 때 줄을 옮기는 소리가 지나쳤다. 무엇이 어색한지 짚어 낸 것은 내 귀였다.

## 논문과 학위를 낳던 수학 난제를 AI가 풀기 시작했다

수학의 난제는 오랫동안 논문과 학위의 원천이었다. 수많은 미해결 문제를 남긴 에르되시는 [논문을 1,500편가량](https://en.wikipedia.org/wiki/Paul_Erd%C5%91s) 썼다. 소수 간격 연구로 유명한 장이탕의 [1991년 박사 논문](https://docs.lib.purdue.edu/dissertations/AAI9215703) 주제는 야코비안 추측이었다. 리만 가설이 참일 때 따라오는 결과를 정리한 [석사 논문](https://huskiecommons.lib.niu.edu/allgraduate-thesesdissertations/1922)도 있다.

2026년, AI가 그 난제들에 답을 내놓기 시작했다. 야코비안 추측은 3차원 이상에서 반례가 나왔다. 리만 가설의 증명은 [수학자가 AI와 함께 만들었다](https://arxiv.org/abs/2612.00887). 검증 단계는 저마다 다르다.

| 문제 | AI의 결과 | 검증 상태 (2026년 12월 31일 확인) |
| --- | --- | --- |
| 단위거리 추측 (에르되시, 1946) | 5월, OpenAI 내부 모델이 반례 제시 | 수학자 9명이 사람이 읽을 논문으로 다시 정리 |
| 야코비안 추측 (켈러, 1939) | 7월, 알푀게가 Claude Fable 5로 찾은 3차원 반례 공개 | 검산됨. 3차원 이상은 거짓, 2차원은 미해결 |
| 리만 가설 (리만, 1859) | 11월, 알푀게가 Claude로 만든 Lean 증명 공개 | Lean FRO와 Mathlib이 형식 증명을 인증. 사람의 이해는 진행 중 |
| 나비에–스토크스 (밀레니엄 문제) | 9월 OpenAI, 11월 버크매스터와 알푀게가 각각 해결 주장 | 학계 검증 진행 중 |
| 버치–스위너턴다이어 추측 (밀레니엄 문제) | 12월, OpenAI가 증명 문서와 형식 검증 공개 | 동료평가 전 |

Lean은 증명의 모든 단계를 컴퓨터로 확인하는 언어다. 리만 가설의 증명은 [Lean 코드로 1,700만 줄](https://leanprover-community.github.io/blog/posts/riemann-hypothesis/)이다. 컴퓨터는 맞는다고 확인했고, 사람이 이해하는 작업은 이제 진행 중이다. 12월에는 [39쪽짜리 해설 논문](https://arxiv.org/abs/2612.09198)도 나왔다. 밀레니엄 문제에 상금을 건 클레이 수학연구소는 최근 발표된 증명들을 [사람이 엄밀하게 이해하기까지 험난한 길이 될 것](https://www.claymath.org/news/millennium-prize-problems-update/)이라고 밝혔다.

그렇다고 AI가 모든 난제를 해결한 것은 아니다. OpenAI가 [약 4,000개의 미해결 문제에 도전한 실험](https://www.quantamagazine.org/updates/transformation/deluge-of-377-openai-proofs-bewilders-the-math-world)에서도 90% 이상은 풀리지 않았다.

![AI가 새로 해결했다고 발표한 비율 막대그래프. Google DeepMind 2026년 초 0.6%, Google DeepMind 2026년 5월 2.5%, OpenAI 2026년 10월 약 9%](/assets/images/expertise-unsolved-math.svg)

그래도 연구자들의 태도는 이미 달라졌다. 에르되시 문제를 수십 개 푼 노가 알론은 AI가 풀기 시작한 뒤로는 [그 문제들을 더 붙들 이유가 없다](https://www.quantamagazine.org/why-the-legendary-erdos-problems-are-falling-to-ai-20260803/)며 손을 뗐다. 테런스 타오는 답만 대량으로 거둬들이면 [수학의 여러 분야가 예전보다 메마를 수 있다](https://www.quantamagazine.org/updates/transformation/deluge-of-377-openai-proofs-bewilders-the-math-world)고 우려했다. 난제는 답뿐 아니라 그 답을 찾는 사람도 길러 왔기 때문이다.

## 학위와 특허는 역대 가장 많다

전문성을 증명하는 제도가 흔들린다는데, 그 증명서는 어느 때보다 많이 나온다.

![꺾은선그래프 두 개. 국내 박사학위 취득자는 1999년 5,586명에서 2025년 19,831명으로, 신규 박사 무직 비율은 2014년 24.5%에서 2025년 33.3%로 늘었다](/assets/images/expertise-phd.svg)

2025년 국내 박사학위 취득자는 [19,831명](https://news.unn.net/news/articleView.html?idxno=590690)으로 1999년의 약 3.5배다. 특허도 마찬가지다. 2025년 전 세계 특허 출원은 [약 390만 건으로 전년보다 6.0% 늘었고](https://www.wipo.int/web-publications/world-intellectual-property-indicators-2026/en/patents-highlights.html), 한국 특허관청에 접수된 출원은 260,797건으로 5.9% 늘었다. 이 증가와 박사 취업난이 AI 때문이라는 근거는 찾지 못했다. 다만 학위와 특허를 가졌다는 사실만으로 돋보이기는 어려워졌다.

AI의 영향은 연구 현장의 설문에서 드러난다. 영국 마팅게일 재단이 2026년 수학 대학원생과 교수 등 262명에게 물었더니, [교수 등 연구자의 70%가 박사 교육을 가장 바뀌어야 할 것 중 하나로 꼽았다](https://martingale.foundation/wp-content/uploads/2026/10/Martingale-Foundation-Mathematics-in-the-Age-of-AI-Briefing-Note.pdf). 무작위 표본은 아니지만 한 교수의 말은 오래 남는다. “수학 박사를 한다는 것이 무엇을 뜻하는지 이제 모르겠다.”

## 전문성의 무게는 답에서 검증으로 옮겨 간다

| | 지금까지 증명한 것 | AI가 흔드는 것 | 제도의 움직임 | 남는 전문성 (내 해석) |
| --- | --- | --- | --- | --- |
| **학위** | 분야를 조사하고 새 지식에 기여하는 능력 | 좋은 결과물이 곧 저자의 실력이라는 등식 | AI 사용 신고, 구술심사에서 본인의 이해 확인 (킹스칼리지 런던) | 질문을 고르고, 검증을 설계하고, 설명하는 능력 |
| **특허** | 새롭고 진보한 기술을 발명했다는 사실 | 발명 후보를 만드는 데 드는 비용 | 사람의 실질적 기여를 요구, 연구노트로 확인 (지식재산처) | 착상의 기록과 실험으로 확인한 효과 |

**학위.** 수학자 토머스 코버다는 [박사 논문만으로는 더 이상 실력을 믿을 만하게 가늠할 수 없다](https://arxiv.org/pdf/2609.28140)고 썼다. 그는 논문에 문제가 어떻게 생겨났고 무엇이 실패했는지, 기계에 무엇을 맡기고 무엇을 확인했는지 담자고 제안한다. 앞의 마팅게일 조사에서도 학자의 71%는 앞으로 5년 동안 박사 심사에서 구술시험의 비중이 커질 것으로 내다봤다.

**특허.** 지식재산처는 2026년 6월, AI에 일반적인 지시를 입력하고 결과를 그대로 출원하면 [특허를 받을 수 없고, 받더라도 무효가 된다](https://www.moip.go.kr/ko/kpoBultnDetail.do?aprchId=BUT0000029&menuCd=SCD0200618&ntatcSeq=20927&sysCd=SCD02)고 안내했다. 미국 특허상표청도 [AI는 발명자가 될 수 없으며 사람이 쓰는 도구](https://govinfo.gov/content/pkg/FR-2025-11-28/pdf/2025-21457.pdf)라고 정리했다.

두 제도는 같은 것을 묻기 시작했다. 결과물이 있는지뿐 아니라, 그 과정에서 사람이 무엇을 판단했는지를 묻는다.

내 반주기도 마찬가지다. AI는 코드를 쓰고 논문을 요약해 준다. 하지만 Suno의 미디를 정답으로 믿어도 되는지는 내가 의심하고 확인해야 할 몫이다. 학위가 있든 없든, 앞으로 전문가라고 불릴 사람은 그 의심과 확인의 기록을 내놓을 수 있는 사람일 것이다.

여러분의 분야에서는 AI가 답을 내놓은 뒤에 누가, 무엇으로 그 답을 확인하고 있는가?

## 출처

2026년 12월 31일에 확인했다.

### 음악 채보와 음원 분리

- [MuScriptor: An Open Model for Multi-Instrument Music Transcription](https://arxiv.org/html/2607.08168v1) (Rouard 외, 2026)
- [MUSDB18-HQ 음원 분리 벤치마크 비교표](https://opencodepapers-b7572d.gitlab.io/benchmarks/music-source-separation-on-musdb18-hq.html), [Stem Fission](https://arxiv.org/abs/2612.27694) (Dunn 외, 2026)
- Suno: [Studio 2.0 안내](https://help.suno.com/en/articles/13670529), [미디 내보내기](https://help.suno.com/en/articles/13925249), [요금제](https://suno.com/pricing), [이용약관](https://suno.com/terms)
- 박사 논문: [Benetos, 2012](https://webspace.eecs.qmul.ac.uk/emmanouil.benetos/papers/benetos_thesis.pdf), [Manilow, 2022](https://interactiveaudiolab.github.io/assets/papers/thesis_emanilow.pdf), [Riley, 2025](https://webspace.eecs.qmul.ac.uk/s.e.dixon/phd/XavierRiley-PhD-Thesis.pdf)

### 수학과 AI

- [Remarks on the disproof of the unit distance conjecture](https://arxiv.org/html/2605.20695v1) (Alon 외, 2026)
- [Semi-Autonomous Mathematics Discovery with Gemini](https://arxiv.org/html/2601.22401v3), [DeepMind의 353개 문제 실험](https://arxiv.org/html/2605.22763v1)
- Quanta Magazine: [에르되시 문제와 AI](https://www.quantamagazine.org/why-the-legendary-erdos-problems-are-falling-to-ai-20260803/), [OpenAI 증명 377건](https://www.quantamagazine.org/updates/transformation/deluge-of-377-openai-proofs-bewilders-the-math-world)
- 리만 가설: [Lean FRO·Mathlib 공동 성명](https://leanprover-community.github.io/blog/posts/riemann-hypothesis/), [클레이 수학연구소 성명](https://www.claymath.org/news/millennium-prize-problems-update/), [AI의 역할을 분석한 논문](https://arxiv.org/abs/2612.00887), [증명 해설 논문](https://arxiv.org/abs/2612.09198)
- Wikipedia: [Jacobian conjecture](https://en.wikipedia.org/wiki/Jacobian_conjecture), [Millennium Prize Problems](https://en.wikipedia.org/wiki/Millennium_Prize_Problems), [Paul Erdős](https://en.wikipedia.org/wiki/Paul_Erd%C5%91s)
- 학위 논문: [장이탕, 1991](https://docs.lib.purdue.edu/dissertations/AAI9215703), [Read, 2002](https://huskiecommons.lib.niu.edu/allgraduate-thesesdissertations/1922)

### 학위와 특허

- 박사 취득자: [e-나라지표](https://www.index.go.kr/unify/idx-info.do?idxCd=1550), [한국대학신문](https://news.unn.net/news/articleView.html?idxno=590690)
- 신규 박사 무직 비율: [경향신문](https://www.khan.co.kr/article/202503021046001), [아시아경제](https://view.asiae.co.kr/article/2026062908544288431)
- [Training Mathematicians in the Age of AI](https://arxiv.org/pdf/2609.28140) (Koberda, 2026), [Martingale Foundation 설문](https://martingale.foundation/wp-content/uploads/2026/10/Martingale-Foundation-Mathematics-in-the-Age-of-AI-Briefing-Note.pdf)
- [킹스칼리지 런던 박사 심사 AI 지침](https://www.kcl.ac.uk/about/strategy/learning-and-teaching/ai-guidance/doctoral-assessment)
- [WIPO 세계지식재산지표 2026](https://www.wipo.int/web-publications/world-intellectual-property-indicators-2026/en/patents-highlights.html), [지식재산처 보도자료](https://www.moip.go.kr/ko/kpoBultnDetail.do?aprchId=BUT0000029&menuCd=SCD0200618&ntatcSeq=20927&sysCd=SCD02), [미국 특허상표청 지침](https://govinfo.gov/content/pkg/FR-2025-11-28/pdf/2025-21457.pdf)
