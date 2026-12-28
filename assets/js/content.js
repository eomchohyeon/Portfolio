/* ==========================================================================
   CHOHYUN.OS — CONTENT
   사이트의 모든 텍스트/이미지는 이 파일에서 수정합니다.
   - 이미지: assets/img/ 에 파일을 넣고 경로를 문자열로 지정하세요.
     비워두면('') 자동으로 플레이스홀더가 표시됩니다.
   - 프로젝트 추가: projects 배열에 같은 형식의 객체를 하나 더 넣으면 됩니다.
   - 텍스트 안의 *단어* 는 강조(실버) 처리됩니다. (about.statement)
   ========================================================================== */
window.SITE = {
  profile: {
    name: 'EOM CHOHYUN',
    email: 'eomchohyeon@gmail.com',
    status: 'Available 2027',
    headerStatus: 'Open to work · 2027', // 상단 헤더 상태 표시
    links: [
      { label: 'GitHub', url: 'https://github.com/eomchohyeon' },
      { label: 'Form Labs', url: 'https://eomchohyeon.github.io/form-lab/' }
    ]
  },

  boot: [
    'CHOHYUN.OS [Version 26.12.0]',
    '(c) EOM CHOHYUN. All rights reserved.',
    '',
    '> mounting /identity ................ OK',
    '> loading module  DESIGN ............ OK',
    '> loading module  BUILD ............. OK',
    '> loading module  CREATE ............ OK',
    '> loading module  EXPERIMENT ........ OK',
    '> calibrating taste ................. 100%',
    '> rejecting templates ............... DONE',
    '',
    '> SYSTEM READY_'
  ],

  band: ['DESIGN', 'BUILD', 'CREATE', 'EXPERIMENT'],

  about: {
    portrait: 'assets/img/portrait.jpg',
    // 시스템 메타데이터 (디코딩 효과로 등장)
    sys: ['SYS.02 / About me', 'System active', 'EOM CHOHYEON', 'Multidisciplinary designer'],
    // 메인 타이틀: *단어* = 강조
    title: ['Design is my *core*.', 'Tech is my *extension*.'],
    heading: '브랜드를 설계하고, 경험을 구현하며, 비즈니스의 가치를 확장합니다.',
    body: [
      '브랜딩, UI/UX, 웹디자인과 그래픽 디자인을 아우르는 디자이너 엄초현입니다. 브랜드 아이덴티티 구축부터 제품 기획, 패키지 디자인, 웹사이트 구현 및 커머스 운영까지 경험하며 디자인이 실제 비즈니스로 연결되는 전 과정을 이해하고 있습니다.',
      '디자인과 기술의 경계를 넘어 생성형 AI, 바이브코딩, 3D 디자인, 인터랙티브 웹을 탐구합니다. 다양한 AI 도구와 개발 환경을 실무에 접목하여 작업의 효율과 표현의 가능성을 확장하고, 아이디어를 실제로 작동하는 결과물로 구현합니다.'
    ],
    keys: ['Brand Identity', 'UI/UX & Web', 'Graphic Design', 'AI & Creative Coding'],
    experience: [
      '브랜드 아이덴티티 및 비주얼 시스템 구축',
      'UI/UX 디자인 및 반응형 웹사이트 구현',
      '웹디자인 및 웹퍼블리싱',
      '제품 기획 및 상품 디자인',
      '패키지, 라벨, 인쇄물 디자인 및 제작',
      '국내외 제조업체 커뮤니케이션 및 제품 제작 진행',
      '자사몰 구축 및 이커머스 채널 운영',
      '상품 상세페이지 및 마케팅 콘텐츠 제작',
      '생성형 AI 기반 이미지 및 콘텐츠 제작',
      'SNS 콘텐츠 기획 및 브랜드 운영'
    ],
    // 프로필 정보: [그룹명, 한국어 설명, [[항목, 값]]]
    //  값: 'A / B / C' = 키워드 나열, 배열 = 목록, ['라벨', '값'] = 용도별 구분
    spec: [
      ['Capability', '핵심 분야', [
        ['Discipline', 'Branding / UI·UX / Web Design / Graphic Design / Package Design / Editorial Design / 3D Design']
      ]],
      ['Toolkit', '도구 및 기술', [
        ['Design Tools', 'Figma / Photoshop / Illustrator / InDesign / Adobe XD'],
        ['3D & Motion', 'SketchUp / After Effects / Premiere Pro / CapCut'],
        ['Development', 'HTML / CSS / JavaScript / Web Publishing / VS Code / GitHub'],
        ['AI & Technology', [
          ['AI Assistant', 'ChatGPT / Claude / Gemini'],
          ['AI Image Generation', 'Nano Banana'],
          ['AI Coding', 'Claude / Codex'],
          'Vibe Coding / Creative Coding / Generative AI'
        ]],
        ['Productivity', 'Notion / Project Management / AI Workflow'],
        ['Commerce', 'Cafe24 / Naver Smart Store / Coupang / PlayAuto']
      ]],
      ['Background', '학력 · 교육 · 자격', [
        ['Education', '대구대학교 (2021–2025)'],
        ['Training', [
          '영진직업전문학교 디지털 디자인 양성 과정 (2024.12–2025.06)',
          '소프트웨어 개발 및 데이터베이스 학습',
          'Claude 기반 AI 바이브코딩 과정'
        ]],
        ['Certifications', ['웹디자인개발기능사', '컴퓨터그래픽스운용기능사', 'GTQ 1급', 'GTQi 1급', '컴퓨터활용능력 2급', 'ITQ A등급 (한글, 파워포인트)']],
        ['Exam Passed', '정보처리기사 필기 합격']
      ]],
      ['Process', '작업 프로세스', [
        ['Mode', 'Research → Plan → Design → Build → Launch → Evolve']
      ]]
    ]
  },

  capabilities: [
    {
      verb: 'DESIGN',
      text: '브랜드의 핵심을 시각 언어로 번역합니다. 로고, 타이포그래피, 컬러, 그래픽 시스템까지 일관된 아이덴티티를 설계합니다.',
      tags: ['Brand Identity', 'Visual System', 'Typography', 'Editorial']
    },
    {
      verb: 'BUILD',
      text: '디자인을 직접 코드로 구현합니다. 인터랙션과 모션이 살아있는 웹 경험을 디자인 의도 그대로 만듭니다.',
      tags: ['HTML / CSS / JS', 'Responsive Web', 'Cafe24', 'Figma Prototype']
    },
    {
      verb: 'CREATE',
      text: '패키지, 리플렛, 이벤트 배너, 상세페이지, SNS 콘텐츠까지 브랜드가 사람과 만나는 모든 접점을 만듭니다.',
      tags: ['Package', 'Editorial', 'Banner', 'Detail Page']
    },
    {
      verb: 'EXPERIMENT',
      text: '정답이 없는 영역에 질문을 던집니다. 형태와 반응, 인터랙션을 실험하는 랩 프로젝트를 지속합니다.',
      tags: ['Creative Coding', 'Generative', 'Lab Series', 'R&D']
    }
  ],

  /* 프로젝트 — cover: 16:10 권장
     gallery: { src, label, caption } — 4:3 / 3:4 / 16:9 순서로 배치됩니다.
              long: true 를 넣으면 상세페이지처럼 세로로 긴 이미지를 원본 비율 그대로 보여줍니다.
     links: [{ label, url }] — 케이스 하단 버튼 (여러 개 가능) */
  projects: [
    {
      id: 'lini-mochi',
      category: 'Branding Design',   // Projects 상단 분류 바
      kind: 'work',   // work = 실무 프로젝트 / personal = 개인 프로젝트
      title: 'LINI',
      kicker: 'Dessert Brand / Branding / Space',
      year: '2026',
      client: 'LINI — Dessert Brand',
      role: 'Brand Designer — Concept to Design (100%)',
      tags: ['Brand Concept', 'Logo', 'Package', 'Space', 'Website', 'SNS'],
      summary: '디저트 브랜드 LINI의 브랜드 컨셉 기획부터 로고, 패키지, 매장 공간, 공식 홈페이지, SNS까지. 전 디자인 과정을 직접 진행했습니다.',
      cover: 'assets/img/works/lini-cover.jpg',
      // ── 상세페이지 전용 (메인 목록 카드는 위 title/kicker/summary 사용) ──
      theme: 'lini',   // 상세페이지를 리니 브랜드 컬러·폰트로 표시
      titleLogo: 'assets/img/works/lini/wordmark-red.png',   // 맨 위 제목 자리에 표시할 로고
      caseCover: {
        src: 'assets/img/works/lini/logo-stack.png', alt: 'LINI 시그니처 로고',
        notes: ['LINI — Signature logo', 'Fig. 01', 'Brand red #F10303', 'Logo design']
      },
      // 로고 디자인 설명 섹션 — 문구는 자유롭게 수정하세요
      logoDesign: {
        title: ['Fruit on top.', 'Soft at heart.'],
        intro: ['생과일과 생크림을 올린 대표 메뉴의 모습을 그대로 브랜드의 얼굴로 만들었습니다.'],
        // 해부도: x/y 는 보드 위 위치(%)
        anatomy: {
          src: 'assets/img/works/lini/logo-stack.png', alt: 'LINI 로고 구조',
          points: [
            { x: 63, y: 11, title: 'Fresh fruit topping', ko: '과일 토핑', body: '토핑만 봐도 생과일 디저트임을 알 수 있게' },
            { x: 21, y: 30, title: 'Cream line', ko: '생크림 라인', body: '흰 물결로 생크림을 표현하고 심볼을 하나로 묶음' },
            { x: 50, y: 41, title: 'Three smiling friends', ko: '웃는 캐릭터 세 개', body: '크림구름 마을의 세 친구 린이·모우·찌우' },
            { x: 15, y: 66, title: 'Round wordmark', ko: '둥근 워드마크', body: '두툼하고 둥근 획으로 말랑한 질감 표현' },
            { x: 12, y: 83, title: 'Offset outline', ko: '오프셋 외곽선', body: '스티커 같은 입체감, 멀리서도 또렷하게' }
          ]
        },
        parts: [
          { src: 'assets/img/works/lini/symbol.png', title: 'Symbol', ko: '심볼', body: '스티커·컵·SNS 프로필 등 작은 공간용' },
          { src: 'assets/img/works/lini/wordmark.png', title: 'Wordmark', ko: '워드마크', body: '대·소문자를 섞어 리듬감을 준 로고타입' }
        ],
        palette: [
          { name: 'LINI Red', hex: '#F10303', ko: '메인 컬러' },
          { name: 'Cream White', hex: '#FFFFFF', ko: '로고 · 생크림' },
          { name: 'Soft Blush', hex: '#FFF0F0', ko: '보조 배경' },
          { name: 'Ink', hex: '#111111', ko: '본문 텍스트' }
        ]
      },
      // 제품 단면: AI로 직접 생성하고 보정한 모찌 단면 이미지 (사용자 확인 사항)
      crossSection: {
        title: '속까지 보이는 모찌',
        note: '모찌의 속 재료와 식감이 한눈에 보이도록 단면 이미지를 AI로 직접 생성하고, 과일 결과 크림 질감, 색감을 하나하나 보정했습니다.',
        tags: ['AI 이미지 생성', '리터칭 · 보정'],
        groups: [
          { name: '대왕 모찌', items: [
            { src: 'assets/img/works/lini/cross-section/giant-strawberry.webp', name: '딸기' },
            { src: 'assets/img/works/lini/cross-section/giant-strawberry-red-bean.webp', name: '딸기 팥' },
            { src: 'assets/img/works/lini/cross-section/giant-tangerine-cream.webp', name: '귤 크림' },
            { src: 'assets/img/works/lini/cross-section/giant-strawberry-mango.webp', name: '딸기 망고' },
            { src: 'assets/img/works/lini/cross-section/giant-strawberry-choco.webp', name: '딸기 초코' },
            { src: 'assets/img/works/lini/cross-section/giant-strawberry-banana-choco.webp', name: '딸바 초코' },
            { src: 'assets/img/works/lini/cross-section/giant-banana.webp', name: '바나나' },
            { src: 'assets/img/works/lini/cross-section/giant-shine-red-bean.webp', name: '샤인 팥' },
            { src: 'assets/img/works/lini/cross-section/giant-apple-cinnamon.webp', name: '사과 시나몬' },
            { src: 'assets/img/works/lini/cross-section/giant-whole-peach.webp', name: '통복숭아' },
            { src: 'assets/img/works/lini/cross-section/giant-whole-mango.webp', name: '통망고' },
            { src: 'assets/img/works/lini/cross-section/giant-melon.webp', name: '멜론' },
            { src: 'assets/img/works/lini/cross-section/giant-very-berry.webp', name: '베리베리' },
            { src: 'assets/img/works/lini/cross-section/giant-blueberry-cheesecake.webp', name: '블루베리 치케' },
            { src: 'assets/img/works/lini/cross-section/giant-watermelon.webp', name: '수박' },
            { src: 'assets/img/works/lini/cross-section/giant-pineapple-cream.webp', name: '파인애플 크림' },
            { src: 'assets/img/works/lini/cross-section/giant-red-bean.webp', name: '팥' }
          ] },
          { name: '한입 모찌', items: [
            { src: 'assets/img/works/lini/cross-section/mini-strawberry.webp', name: '딸기' },
            { src: 'assets/img/works/lini/cross-section/mini-strawberry-red-bean.webp', name: '딸기 팥' },
            { src: 'assets/img/works/lini/cross-section/mini-strawberry-choco.webp', name: '딸기 초코' },
            { src: 'assets/img/works/lini/cross-section/mini-strawberry-mango.webp', name: '딸기 망고' },
            { src: 'assets/img/works/lini/cross-section/mini-banana-choco.webp', name: '바나나 초코' },
            { src: 'assets/img/works/lini/cross-section/mini-choco-banana.webp', name: '초바' },
            { src: 'assets/img/works/lini/cross-section/mini-mango.webp', name: '망고' },
            { src: 'assets/img/works/lini/cross-section/mini-melon.webp', name: '멜론' },
            { src: 'assets/img/works/lini/cross-section/mini-very-berry.webp', name: '베리베리' },
            { src: 'assets/img/works/lini/cross-section/mini-blueberry-cheesecake.webp', name: '블루베리 치케' },
            { src: 'assets/img/works/lini/cross-section/mini-watermelon.webp', name: '수박' },
            { src: 'assets/img/works/lini/cross-section/mini-red-bean-butter.webp', name: '앙버터' },
            { src: 'assets/img/works/lini/cross-section/mini-dark-choco.webp', name: '생초코' },
            { src: 'assets/img/works/lini/cross-section/mini-pigbar.webp', name: '돼지바맛' },
            { src: 'assets/img/works/lini/cross-section/mini-churros.webp', name: '츄러스맛' }
          ] }
        ]
      },
      // 캐릭터 스토리텔링 — 세 친구가 모여 로고 심볼이 됨
      characters: {
        logo: 'assets/img/works/lini/character/logo-friends.webp',
        title: '크림구름 마을에 사는 세 모찌 친구들!',
        story: '세 친구는 세상에 흩어진 맛있는 과일을 찾아\n크림구름 위를 여행해요.\n찾은 과일로 가장 맛있는 과일 디저트를 만들어\n사람들에게 행복을 전하는 것이 우리의 꿈!',
        logoNote: '로고 속 웃는 얼굴 셋은 린이·모우·찌우, 세 모찌 친구가 크림구름 위에 모인 모습입니다.',
        cast: [
          { name: '린이', role: '용감한 리더', src: 'assets/img/works/lini/character/rini.webp', desc: '새로운 과일을 제일 먼저\n발견하는 모험가예요.\n친구들을 이끌고\n용감하게 도전해요!', likes: '새로운 과일 찾기' },
          { name: '모우', role: '먹잘알 푸드 전문가', src: 'assets/img/works/lini/character/mou.webp', desc: '맛을 느끼는 감각이 뛰어나\n최고의 조합을 찾아내요.\n신중하고 차분하지만\n먹을 때는 진심!', likes: '맛있는 조합 연구' },
          { name: '찌우', role: '엉뚱한 발명가', src: 'assets/img/works/lini/character/jjiu.webp', desc: '기발한 아이디어로\n새로운 모찌를 만들어요.\n엉뚱하지만 누구보다\n창의적이에요!', likes: '신메뉴 만들기' }
        ],
        day: [
          { src: 'assets/img/works/lini/character/day-01-meeting.webp', title: '과일 아이디어 회의', line: '오늘은 어떤 과일을 찾을까?' },
          { src: 'assets/img/works/lini/character/day-02-departure.webp', title: '과일 여행 출발!', line: '크림구름 위를 신나게 출발~' },
          { src: 'assets/img/works/lini/character/rini.webp', scale: .7, title: '맛있는 과일 발견!', line: '신선하고 맛있는 과일을 찾았다!' },
          { src: 'assets/img/works/lini/character/day-04-research.webp', title: '최고의 조합 연구', line: '어떤 조합이 가장 맛있을까?' },
          { src: 'assets/img/works/lini/character/day-05-complete.webp', title: '행복을 전하는 모찌 완성!', line: '우리의 모찌로 모두가 행복하길!' }
        ]
      },
      // 첫 화면(히어로): 키오스크 시작 화면처럼 빨간 바탕에 크림이 흘러내리는 화면 + 로고
      hero: { logo: 'assets/img/works/lini/logo-stack.png' },
      lead: '하나의 브랜드, 모든 고객 접점을 설계하다.',
      meta: [
        ['Project', 'LINI'],
        ['Type', '360° Integrated Branding & Brand Experience Design'],
        ['Role', 'Brand & Experience Designer'],
        ['Period', ['2026.05 — Present', '2026.05–06 브랜드 기획 및 4개 지점 오픈 준비', '이후 오프라인 매장 및 백화점 팝업스토어 디자인 지속 진행']]
      ],
      slogan: ['One brand.', 'Every touchpoint.'],
      // Overview 아래 칩 — 첫 문장에 적힌 담당 영역
      touchpoints: ['Logo', 'Package', 'Space', 'Graphic', 'Website', 'SNS & Marketing'],
      sections: [
        { label: 'Overview', body: [
          '리니의 브랜드 기획부터 로고, 패키지, 공간, 그래픽, 공식 홈페이지, SNS 및 마케팅 콘텐츠까지 브랜드 전반의 디자인을 직접 담당했습니다.',
          '5월부터 6월까지 4개 지점의 오픈을 준비했으며, 이후 6회 백화점 팝업 프로젝트의 디자인을 담당하며 브랜드 경험을 지속적으로 확장했습니다.',
          '브랜드의 시각적 정체성을 구축하는 데 그치지 않고 실제 제품, 공간, 디지털 환경에 적용하여 고객이 만나는 모든 접점에서 일관된 브랜드 경험을 설계했습니다.'
        ] }
      ],
      // 핵심 수치 (스크롤 진입 시 카운트업)
      stats: [
        { value: 4, pad: 2, label: 'Retail stores', ko: '오프라인 매장 공간 디자인' },
        { value: 6, pad: 2, label: 'Pop-up projects', ko: '백화점 팝업 프로젝트' },
        { value: 100, suffix: '%', label: 'Designed by me', ko: '모든 디자인 직접 제작' },
        { value: 360, suffix: '°', label: 'Brand experience', ko: '온·오프라인 통합 브랜딩' }
      ],
      // 타임라인: when 이 비어 있으면 날짜를 표시하지 않음 (확인된 날짜만 입력)
      timeline: [
        { when: '2026.05–06', title: 'Brand development & store launch', ko: '브랜드 기획, 아이덴티티 구축, 패키지 디자인 및 4개 지점 오픈 준비' },
        { when: '', title: 'Store expansion', ko: '총 4개 오프라인 매장 공간 디자인' },
        { when: '', title: 'Pop-up projects', ko: '백화점 팝업스토어 공간 및 현장 그래픽 디자인' },
        { when: '', title: 'Digital & marketing', ko: '공식 홈페이지, 인스타그램 피드 및 마케팅 콘텐츠 디자인' }
      ],
      // 포스터 가로 드래그 갤러리: src 에 이미지 경로, caption 에 설명 (비어 있으면 자리표시)
      posters: [
        { src: 'assets/img/works/lini/poster/fresh-fruit-mochi.webp', caption: 'Fresh & Fruit Mochi' },
        { src: 'assets/img/works/lini/poster/strawberry-banana.webp', caption: '딸기 바나나 초코 모찌' },
        { src: 'assets/img/works/lini/poster/strawberry.webp', caption: '딸기 크림 속 모찌' },
        { src: 'assets/img/works/lini/poster/yangzhi-orange.webp', caption: '양쯔깐루 — 오렌지' },
        { src: 'assets/img/works/lini/poster/yangzhi-raspberry.webp', caption: '양쯔깐루 — 산딸기' },
        { src: 'assets/img/works/lini/poster/yangzhi-blueberry.webp', caption: '양쯔깐루 — 블루베리' },
        { src: 'assets/img/works/lini/poster/popup-shinsegae-daegu.webp', caption: '팝업 스토어 — 신세계 대구' },
        { src: 'assets/img/works/lini/poster/yogurt-bark.webp', caption: '요거트 바크' },
        { src: 'assets/img/works/lini/poster/summer-ade.webp', caption: 'Color Your Summer — 에이드' },
        { src: 'assets/img/works/lini/poster/tangerine.webp', caption: '귤 과즙 팡팡 모찌' },
        { src: 'assets/img/works/lini/poster/peach-cream.webp', caption: '통복숭아 크림 모찌' },
        { src: 'assets/img/works/lini/poster/fresh-fruit-mochi-orange.webp', caption: 'Fresh & Fruit Mochi — 오렌지' },
        { src: 'assets/img/works/lini/poster/apple-cinnamon.webp', caption: '애플 시나몬 포근 모찌' },
        { src: 'assets/img/works/lini/poster/red-bean-butter.webp', caption: '앙버터 모찌' },
        { src: 'assets/img/works/lini/poster/chuseok-set.webp', caption: '한가위 모찌 세트' }
      ],
      // 인스타그램 피드: handle(계정 아이디)·bio 는 확인된 값만 입력, posts 의 src/caption 을 채우면 표시됨
      instagram: {
        name: 'LINI', handle: 'liniofficial_',
        bio: '다양한 모찌의 세계\n리니 공식 계정입니다.',   // \n = 줄바꿈
        followers: 4367,
        // 팔로잉 목록 (클릭하면 표시) — 지점 계정
        following: [
          { handle: 'lini._.dongseongro', name: 'LINI 동성로 본점' },
          { handle: 'lini._.chimsan', name: 'LINI 침산 직영점' },
          { handle: 'lini._.suseong', name: 'LINI 수성구청점' },
          { handle: 'lini._.seomyeon', name: 'LINI 서면점' }
        ],
        avatar: 'assets/img/works/lini/logo-stack.png',   // 프로필 사진
        posts: [
          { src: 'assets/img/works/lini/insta/strawberry.webp', caption: '딸기 크림 속 모찌' },
          { src: 'assets/img/works/lini/insta/tangerine.webp', caption: '귤 과즙 팡팡 모찌' },
          { src: 'assets/img/works/lini/insta/shine-muscat.webp', caption: '샤인 팥 품은 모찌' },
          { src: 'assets/img/works/lini/insta/yangzhi-raspberry-pattern.webp', caption: '양쯔깐루 — 산딸기' },
          { src: 'assets/img/works/lini/insta/yangzhi-raspberry.webp', caption: '산딸기 양쯔깐루' },
          { src: 'assets/img/works/lini/insta/yangzhi-raspberry-info.webp', caption: '산딸기 양쯔깐루 — 구성' },
          { src: 'assets/img/works/lini/insta/churros.webp', caption: '츄러스맛 초코 모찌' },
          { src: 'assets/img/works/lini/insta/pineapple.webp', caption: '파인애플 모찌' },
          { src: 'assets/img/works/lini/insta/baemin-collab.webp', caption: '리니 × 배달의민족' },
          { src: 'assets/img/works/lini/insta/yangzhi-blueberry-pattern.webp', caption: '양쯔깐루 — 블루베리' },
          { src: 'assets/img/works/lini/insta/yangzhi-blueberry.webp', caption: '블루베리 양쯔깐루' },
          { src: 'assets/img/works/lini/insta/yangzhi-blueberry-info.webp', caption: '블루베리 양쯔깐루 — 구성' },
          { src: 'assets/img/works/lini/insta/dark-chocolate.webp', caption: '생초코 모찌' },
          { src: 'assets/img/works/lini/insta/peach-cream.webp', caption: '통복숭아 크림 모찌' },
          { src: 'assets/img/works/lini/insta/apple-cinnamon.webp', caption: '애플 시나몬 포근 모찌' },
          { src: 'assets/img/works/lini/insta/yangzhi-orange-pattern.webp', caption: '양쯔깐루 — 오렌지' },
          { src: 'assets/img/works/lini/insta/yangzhi-orange.webp', caption: '오렌지 양쯔깐루' },
          { src: 'assets/img/works/lini/insta/yangzhi-orange-info.webp', caption: '오렌지 양쯔깐루 — 구성' },
          { src: 'assets/img/works/lini/insta/pigbar.webp', caption: '돼지바맛 모찌' },
          { src: 'assets/img/works/lini/insta/red-bean-butter.webp', caption: '앙버터 모찌' },
          { src: 'assets/img/works/lini/insta/chuseok-set.webp', caption: '한가위 모찌 세트' }
        ]
      },
      // 백화점 팝업: 기간·장소는 포스터에 적힌 내용
      // photos = 현장 사진 (첫 번째가 크게 보임, src 에 경로 입력) / images = 버튼으로 여는 자료 (type: poster 포스터, map 위치 안내, menu 메뉴판)
      popups: [
        { ko: '포항 롯데백화점', en: 'Lotte Department Store Pohang', city: 'Pohang', when: '7.24 (금) – 8.6 (목)', place: 'B1층 A행사장',
          photos: [
            { src: 'assets/img/works/lini/popup/pohang-lotte/photo-counter.webp', caption: '판매 카운터' },
            { src: 'assets/img/works/lini/popup/pohang-lotte/photo-customers.webp', caption: '팝업 현장' },
            { src: 'assets/img/works/lini/popup/pohang-lotte/photo-booth.webp', caption: '부스 전경' }
          ],
          images: [
          { type: 'map', src: 'assets/img/works/lini/popup/pohang-lotte/poster-main.webp', caption: '팝업 일정 · 매장 위치 안내' },
          { type: 'poster', src: 'assets/img/works/lini/popup/pohang-lotte/poster-promotion.webp', caption: '인스타그램 프로모션' },
          { type: 'menu', src: 'assets/img/works/lini/popup/pohang-lotte/menu.webp', caption: '메뉴판' }
        ] },
        { ko: '부산 신세계백화점 센텀시티점', en: 'Shinsegae Centum City', city: 'Busan', when: '7.31 (금) – 8.6 (목)', place: 'B1층',
          layout: 'quad',   // quad = 큰 사진 1 + 가로 1 + 세로 2
          photos: [
            { src: 'assets/img/works/lini/popup/busan-centum-shinsegae/photo-front.webp', caption: '부스 정면' },
            { src: 'assets/img/works/lini/popup/busan-centum-shinsegae/photo-counter.webp', caption: '판매 카운터' },
            { src: 'assets/img/works/lini/popup/busan-centum-shinsegae/photo-booth.webp', caption: '부스 전경' },
            { src: 'assets/img/works/lini/popup/busan-centum-shinsegae/photo-side.webp', caption: '부스 측면' }
          ],
          images: [
          { type: 'poster', src: 'assets/img/works/lini/popup/busan-centum-shinsegae/poster-main.webp', caption: '메인 포스터' },
          { type: 'map', src: 'assets/img/works/lini/popup/busan-centum-shinsegae/poster-location.webp', caption: '매장 위치 안내' },
          { type: 'menu', src: 'assets/img/works/lini/popup/busan-centum-shinsegae/menu.webp', caption: '메뉴판' }
        ] },
        { ko: '대구 롯데백화점 상인점', tab: '대구 롯데백화점 상인점 (8월)', en: 'Lotte Department Store Sangin', city: 'Daegu', when: '8.21 (금) – 8.27 (목)', place: 'B1층',
          layout: 'duo',   // duo = 사진 2장 나란히
          photos: [
            { src: 'assets/img/works/lini/popup/daegu-sangin-lotte-august/photo-counter.webp', caption: '판매 카운터' },
            { src: 'assets/img/works/lini/popup/daegu-sangin-lotte-august/photo-front.webp', caption: '부스 정면' }
          ],
          images: [
          { type: 'poster', src: 'assets/img/works/lini/popup/daegu-sangin-lotte-august/poster-main.webp', caption: '메인 포스터' },
          { type: 'map', src: 'assets/img/works/lini/popup/daegu-sangin-lotte-august/poster-location.webp', caption: '매장 위치 안내' },
          { type: 'menu', src: 'assets/img/works/lini/popup/daegu-sangin-lotte/menu-beige.webp', caption: '메뉴판' }
        ] },
        { ko: '울산 롯데백화점', en: 'Lotte Department Store Ulsan', city: 'Ulsan', when: '9.18 (금) – 10.1 (목)', place: '지하 1층',
          layout: 'tall',   // tall = 세로 사진 3장 나란히
          photos: [
            { src: 'assets/img/works/lini/popup/ulsan-lotte/photo-side-left.webp', caption: '부스 왼쪽' },
            { src: 'assets/img/works/lini/popup/ulsan-lotte/photo-front.webp', caption: '부스 정면' },
            { src: 'assets/img/works/lini/popup/ulsan-lotte/photo-side-right.webp', caption: '부스 오른쪽' }
          ],
          images: [
          { type: 'poster', src: 'assets/img/works/lini/popup/ulsan-lotte/poster-main.webp', caption: '메인 포스터' },
          { type: 'map', src: 'assets/img/works/lini/popup/ulsan-lotte/poster-location.webp', caption: '매장 위치 안내' },
          { type: 'menu', src: 'assets/img/works/lini/popup/ulsan-lotte/menu.webp', caption: '메뉴판' }
        ] },
        { ko: '대구 롯데백화점 상인점', tab: '대구 롯데백화점 상인점 (10월)', en: 'Lotte Department Store Sangin', city: 'Daegu', when: '10.9 (금) – 10.15 (목)', place: 'B1층',
          photos: [
            { src: 'assets/img/works/lini/popup/daegu-sangin-lotte/photo-booth.webp', caption: '팝업 부스 전경' },
            { src: 'assets/img/works/lini/popup/daegu-sangin-lotte/photo-counter.webp', caption: '판매 카운터' },
            { src: 'assets/img/works/lini/popup/daegu-sangin-lotte/photo-front.webp', caption: '부스 정면' }
          ],
          images: [
          { type: 'poster', src: 'assets/img/works/lini/popup/daegu-sangin-lotte/poster-main.webp', caption: '메인 포스터' },
          { type: 'map', src: 'assets/img/works/lini/popup/daegu-sangin-lotte/poster-location.webp', caption: '매장 위치 안내' },
          { type: 'menu', src: 'assets/img/works/lini/popup/daegu-sangin-lotte/menu-red.webp', caption: '메뉴판 — 레드' },
          { type: 'menu', src: 'assets/img/works/lini/popup/daegu-sangin-lotte/menu-beige.webp', caption: '메뉴판 — 베이지' }
        ] },
        { ko: '부산 롯데백화점 광복점', en: 'Lotte Department Store Gwangbok', city: 'Busan', when: '11.20 (금) – 12.3 (목)', place: '지하 1층 아쿠아틱쇼 광장 옆',
          photos: [
            { src: 'assets/img/works/lini/popup/busan-gwangbok-lotte/photo-booth.webp', caption: '팝업 부스 전경' },
            { src: 'assets/img/works/lini/popup/busan-gwangbok-lotte/photo-counter.webp', caption: '판매 카운터' },
            { src: 'assets/img/works/lini/popup/busan-gwangbok-lotte/photo-showcase.webp', caption: '쇼케이스' }
          ],
          images: [
          { type: 'poster', src: 'assets/img/works/lini/popup/busan-gwangbok-lotte/poster-main.webp', caption: '메인 포스터' },
          { type: 'map', src: 'assets/img/works/lini/popup/busan-gwangbok-lotte/poster-location.webp', caption: '매장 위치 안내' },
          { type: 'menu', src: 'assets/img/works/lini/popup/busan-gwangbok-lotte/menu-korean.webp', caption: '메뉴판 — 한국어' },
          { type: 'menu', src: 'assets/img/works/lini/popup/busan-gwangbok-lotte/menu-japanese.webp', caption: '메뉴판 — 일본어' },
          { type: 'menu', src: 'assets/img/works/lini/popup/busan-gwangbok-lotte/menu-chinese.webp', caption: '메뉴판 — 중국어' }
        ] }
      ],
      // 메뉴판
      menus: [
        { src: 'assets/img/works/lini/menu/menu-red-all.webp', caption: '전체 메뉴판', r: .707 },
        { src: 'assets/img/works/lini/menu/menu-full-list.webp', caption: '대왕·한입 모찌 메뉴판', r: .707 },
        { src: 'assets/img/works/lini/menu/menu-character.webp', caption: '캐릭터 메뉴판', r: .707 },
        { src: 'assets/img/works/lini/menu/menu-one-bite.webp', caption: '한입 모찌 메뉴판', r: .707 }
      ],
      // 선물세트: 대구 중구 명소 테마 모찌 선물세트 — 기획·디자인 직접, 중구청 답례품으로 실제 납품 (사용자 확인 사항)
      giftset: {
        title: '대구의 이야기를, 달콤하게 담다.',
        sub: 'LINI MOCHI × DAEGU JUNG-GU',
        note: '대구 중구의 여섯 명소를 여섯 가지 모찌로 풀어낸 지역 테마 선물세트입니다. 상품 기획과 제안서 작성부터 맛·컬러·스토리 설정, 개별 포장과 6구 박스 디자인까지 하나하나 직접 기획하고 디자인했고, 중구청 답례품으로 실제 납품했습니다.',
        tags: ['상품 기획', '제안서 작성', '6종 스토리 · 네이밍', '개별 포장 디자인', '6구 박스 디자인', '납품'],
        // 제안서 PDF (연락처가 있는 마지막 명함 페이지는 뺀 공개용 사본)
        proposal: { src: 'assets/img/works/lini/giftset/proposal.pdf', label: '기획 제안서 보기', pages: 18 },
        hero: { src: 'assets/img/works/lini/giftset/box-6.webp', caption: '6구 선물세트 패키지' },
        items: [
          { src: 'assets/img/works/lini/giftset/pouch-01-dongseongro.webp', name: '동성로 설화모찌', flavor: '딸기 크림치즈 모찌', story: '동성로의 화려하고 생기 넘치는 분위기를 새빨간 딸기와 새하얀 크림으로', color: '#E5383B', colorName: '레드 × 화이트' },
          { src: 'assets/img/works/lini/giftset/pouch-02-kimkwangseok.webp', name: '김광석길 감성모찌', flavor: '블루베리 요거트 모찌', story: '김광석길의 음악과 낭만을 은은한 블루베리와 부드러운 요거트로', color: '#9C89C9', colorName: '라벤더 퍼플' },
          { src: 'assets/img/works/lini/giftset/pouch-03-seomun.webp', name: '서문 달빛모찌', flavor: '망고 크림 모찌', story: '서문시장 야시장의 밤 풍경을 망고와 달빛을 닮은 크림으로', color: '#F2C14E', colorName: '옐로우 × 아이보리' },
          { src: 'assets/img/works/lini/giftset/pouch-04-modern-alley.webp', name: '근대골목 추억모찌', flavor: '팥 크림 모찌', story: '근대골목의 오래된 건축물과 추억을 깊고 익숙한 팥 맛으로', color: '#8A5A44', colorName: '브라운 × 크림' },
          { src: 'assets/img/works/lini/giftset/pouch-05-yangnyeongsi.webp', name: '약령시 한방모찌', flavor: '약과 크림치즈 모찌', story: '대구약령시의 전통과 한방 문화를 꿀 향 가득한 약과로', color: '#C9A15B', colorName: '골드 × 베이지' },
          { src: 'assets/img/works/lini/giftset/pouch-06-gyodong.webp', name: '교동 젊음모찌', flavor: '진한 초코 크림치즈 모찌', story: '트렌디한 카페가 모이는 교동의 개성을 진한 초콜릿으로', color: '#4B2E2A', colorName: '다크 브라운' }
        ],
        delivered: [
          { src: 'assets/img/works/lini/giftset/delivered-box.webp', caption: '중구청 단체 선물 박스' },
          { src: 'assets/img/works/lini/giftset/delivered-gift.webp', caption: '프리미엄 답례품 구성' },
          { src: 'assets/img/works/lini/giftset/delivered-bags.webp', caption: '납품용 쇼핑백' }
        ]
      },
      // 키오스크 목업: 메뉴 사진 src, 이름 name, 가격 price (메뉴판에 적힌 금액)
      kiosk: {
        main: 'assets/img/works/lini/kiosk/kiosk-main.webp',
        logo: 'assets/img/works/lini/wordmark.png',
        // 메뉴 제작 설명: 제품 사진은 AI로 직접 생성, 메뉴명은 직접 네이밍 (사용자 확인 사항)
        credit: {
          title: '사진도 이름도, 직접 만든 메뉴',
          note: '키오스크에 들어간 제품 사진은 AI 이미지 생성 도구로 직접 만들고, 메뉴명도 하나하나 직접 지었습니다. 화면만 보고도 모찌의 식감과 과일 토핑이 느껴지도록 사진을 다듬고, 이름만 읽어도 맛이 떠오르도록 네이밍했습니다.',
          tags: ['AI 제품 이미지 생성', '메뉴 네이밍', '키오스크 화면 적용']
        },
        categories: [
          { name: '대왕 모찌', items: [
            { src: 'assets/img/works/lini/kiosk/giant-mochi/strawberry-cream.webp', name: '딸기 크림 속 모찌', price: 9900 },
            { src: 'assets/img/works/lini/kiosk/giant-mochi/strawberry-red-bean.webp', name: '딸기 팥 속 모찌', price: 9900 },
            { src: 'assets/img/works/lini/kiosk/giant-mochi/tangerine-burst.webp', name: '귤 과즙 팡팡 모찌', price: 9900 },
            { src: 'assets/img/works/lini/kiosk/giant-mochi/tangerine-red-bean.webp', name: '귤 과즙 팥 달콤 모찌', price: 9900 },
            { src: 'assets/img/works/lini/kiosk/giant-mochi/banana-choco.webp', name: '바나나 초코 꿀조합 모찌', price: 7900 },
            { src: 'assets/img/works/lini/kiosk/giant-mochi/strawberry-banana-choco.webp', name: '딸바 초코 모찌', price: 9900 },
            { src: 'assets/img/works/lini/kiosk/giant-mochi/strawberry-choco.webp', name: '딸기 초코 속 모찌', price: 9900 },
            { src: 'assets/img/works/lini/kiosk/giant-mochi/red-bean-butter.webp', name: '앙버터에 빠진 모찌', price: 7900 },
            { src: 'assets/img/works/lini/kiosk/giant-mochi/shine-muscat-red-bean.webp', name: '샤인 팥 품은 모찌', price: 9900 },
            { src: 'assets/img/works/lini/kiosk/giant-mochi/apple-cinnamon.webp', name: '애플 시나몬 포근 모찌', price: 9900 },
            { src: 'assets/img/works/lini/kiosk/giant-mochi/whole-peach-cream.webp', name: '통복숭아 크림 모찌', price: 9900 },
            { src: 'assets/img/works/lini/kiosk/giant-mochi/whole-mango-coconut.webp', name: '통망고 코코넛 가득 모찌', price: 9900 },
            { src: 'assets/img/works/lini/kiosk/giant-mochi/mango-coconut.webp', name: '망고 코코넛 모찌', price: 9900 },
            { src: 'assets/img/works/lini/kiosk/giant-mochi/mango-strawberry-summer.webp', name: '망고 딸기 썸머 모찌', price: 9900 },
            { src: 'assets/img/works/lini/kiosk/giant-mochi/melon.webp', name: '멜론 달콤 천국 모찌', price: 9900 },
            { src: 'assets/img/works/lini/kiosk/giant-mochi/very-berry-cream.webp', name: '베리베리 크림 모찌', price: 9900 },
            { src: 'assets/img/works/lini/kiosk/giant-mochi/blueberry-cheesecake.webp', name: '블루베리 치케 듬뿍 모찌', price: 9900 },
            { src: 'assets/img/works/lini/kiosk/giant-mochi/watermelon.webp', name: '수박 과즙 폭탄 모찌', price: 9900 },
            { src: 'assets/img/works/lini/kiosk/giant-mochi/pineapple.webp', name: '파인애플 상큼 달콤 모찌', price: 9900 }
          ] },
          { name: '한입 모찌', items: [
            { src: 'assets/img/works/lini/kiosk/mini-mochi/strawberry-cream.webp', name: '딸기 크림 속 한입 모찌', price: 5500 },
            { src: 'assets/img/works/lini/kiosk/mini-mochi/strawberry-red-bean.webp', name: '딸기 팥 속 모찌', price: 5500 },
            { src: 'assets/img/works/lini/kiosk/mini-mochi/strawberry-choco.webp', name: '딸기 초코 속 모찌', price: 5500 },
            { src: 'assets/img/works/lini/kiosk/mini-mochi/strawberry-banana-choco.webp', name: '딸바 초코 모찌', price: 5500 },
            { src: 'assets/img/works/lini/kiosk/mini-mochi/banana-choco.webp', name: '바나나 초코 꿀조합 한입 모찌', price: 5500 },
            { src: 'assets/img/works/lini/kiosk/mini-mochi/red-bean-butter.webp', name: '앙버터에 빠진 모찌', price: 5500 },
            { src: 'assets/img/works/lini/kiosk/mini-mochi/mango-coconut.webp', name: '망고 코코넛 한입 모찌', price: 5500 },
            { src: 'assets/img/works/lini/kiosk/mini-mochi/mango-strawberry-summer.webp', name: '망고 딸기 썸머 한입 모찌', price: 5500 },
            { src: 'assets/img/works/lini/kiosk/mini-mochi/melon.webp', name: '멜론 달콤 천국 한입 모찌', price: 5500 },
            { src: 'assets/img/works/lini/kiosk/mini-mochi/very-berry-cream.webp', name: '베리베리 크림 한입 모찌', price: 5500 },
            { src: 'assets/img/works/lini/kiosk/mini-mochi/blueberry-cheesecake.webp', name: '블루베리 치케 듬뿍 한입 모찌', price: 5500 },
            { src: 'assets/img/works/lini/kiosk/mini-mochi/watermelon.webp', name: '수박 과즙 폭탄 한입 모찌', price: 5500 },
            { src: 'assets/img/works/lini/kiosk/mini-mochi/dark-chocolate.webp', name: '다크 생초코 모찌', price: 5500 },
            { src: 'assets/img/works/lini/kiosk/mini-mochi/pigbar.webp', name: '돼지바맛 한입 모찌', price: 5500 },
            { src: 'assets/img/works/lini/kiosk/mini-mochi/churros-choco.webp', name: '츄러스맛 초코 모찌', price: 5500 },
            { src: 'assets/img/works/lini/kiosk/mini-mochi/persimmon-red-bean-cream.webp', name: '곶감 크림팥 짝꿍 모찌', price: 5500 },
            { src: 'assets/img/works/lini/kiosk/mini-mochi/yakgwa-red-bean-cream.webp', name: '약과 팥크림 모찌', price: 5500 },
            { src: 'assets/img/works/lini/kiosk/mini-mochi/red-bean-nut.webp', name: '팥 견과 가득 모찌', price: 5500 }
          ] },
          { name: '양쯔깐루', items: [
            { src: 'assets/img/works/lini/kiosk/yangzhi-ganlu/original.webp', name: '기본 양쯔깐루', price: 10900 },
            { src: 'assets/img/works/lini/kiosk/yangzhi-ganlu/raspberry.webp', name: '산딸기 양쯔깐루', price: 11900 },
            { src: 'assets/img/works/lini/kiosk/yangzhi-ganlu/blueberry.webp', name: '블루베리 양쯔깐루', price: 11900 },
            { src: 'assets/img/works/lini/kiosk/yangzhi-ganlu/orange.webp', name: '오렌지 양쯔깐루', price: 11900 }
          ] }
        ]
      },
      // 매장 공간 디자인: concept(공간 디자인 콘셉트)와 images(외관·내부) 를 채우면 표시됨
      // 공식 홈페이지 — url 을 넣으면 PC/모바일 목업 안에 실제 사이트가 표시됩니다
      website: { url: '리니모찌/index.html', host: 'eomchohyeon.github.io/Portfolio/리니모찌', title: 'LINI 공식 홈페이지' },
      stores: [
        { ko: '동성로 본점', en: 'Dongseongro Flagship Store', city: 'Daegu', concept: '',
          photos: [
            { src: 'assets/img/works/lini/store/dongseongro/exterior-day.webp', caption: '매장 외관' },
            { src: 'assets/img/works/lini/store/dongseongro/street-queue.webp', caption: '거리에서 본 매장' },
            { src: 'assets/img/works/lini/store/dongseongro/storefront-queue.webp', caption: '매장 앞 대기 줄' },
            { src: 'assets/img/works/lini/store/dongseongro/counter-sign.webp', caption: '카운터 사인' },
            { src: 'assets/img/works/lini/store/dongseongro/exterior-night.webp', caption: '야간 간판' }
          ] },
        { ko: '침산 직영점', en: 'Chimsan Direct-Operated Store', city: 'Daegu', concept: '',
          role: {
            tags: ['3D 매장 시뮬레이션', '외관 사인 디자인', '시공 견적용 도면 작성', '시공 견적 진행'],
            note: 'SketchUp으로 매장 내부를 3D 시뮬레이션하고, 외부 간판·시트 디자인과 시공 견적용 도면 작성, 견적 진행까지 직접 담당했습니다.'
          },
          sim: {
            tool: 'SketchUp', caption: '3D 매장 시뮬레이션', layout: 'tall',
            images: [
              { src: 'assets/img/works/lini/store/chimsan/3d/view-04-counter-kiosk.webp', caption: '카운터 · 키오스크' },
              { src: 'assets/img/works/lini/store/chimsan/3d/view-11-front-facade.webp', caption: '매장 정면 파사드' },
              { src: 'assets/img/works/lini/store/chimsan/3d/view-01-floor-plan.webp', caption: '평면도' },
              { src: 'assets/img/works/lini/store/chimsan/3d/view-02-plan-dimensions.webp', caption: '평면 배치 · 치수' },
              { src: 'assets/img/works/lini/store/chimsan/3d/view-03-counter-top.webp', caption: '카운터 · 탑뷰' },
              { src: 'assets/img/works/lini/store/chimsan/3d/view-08-overview-top.webp', caption: '매장 전체 · 탑뷰' },
              { src: 'assets/img/works/lini/store/chimsan/3d/view-09-overview-angle.webp', caption: '매장 전체 · 사선' },
              { src: 'assets/img/works/lini/store/chimsan/3d/view-10-counter-side.webp', caption: '카운터 · 측면' },
              { src: 'assets/img/works/lini/store/chimsan/3d/view-05-kitchen-sink.webp', caption: '주방 · 싱크' },
              { src: 'assets/img/works/lini/store/chimsan/3d/view-06-kitchen-workspace.webp', caption: '주방 · 작업 공간' },
              { src: 'assets/img/works/lini/store/chimsan/3d/view-07-kitchen-prep.webp', caption: '주방 · 작업대' }
            ]
          },
          plan: { src: 'assets/img/works/lini/store/chimsan/signage-plan.webp', caption: '외관 사인 시공 견적용 도면' },
          photos: [
            { src: 'assets/img/works/lini/store/chimsan/exterior.webp', caption: '매장 외관' },
            { src: 'assets/img/works/lini/store/chimsan/interior-counter.webp', caption: '내부 카운터' },
            { src: 'assets/img/works/lini/store/chimsan/interior-counter-front.webp', caption: '카운터 정면' },
            { src: 'assets/img/works/lini/store/chimsan/interior-poster-wall.webp', caption: '양쯔깐루 포스터 월' },
            { src: 'assets/img/works/lini/store/chimsan/interior-pop.webp', caption: '내부 POP' }
          ] },
        { ko: '수성구청점', en: 'Suseong-Gucheong Store', city: 'Daegu', concept: '',
          role: {
            tags: ['3D 매장 시뮬레이션', '외관 사인 디자인', '시공 견적용 도면 작성', '시공 견적 진행'],
            note: 'SketchUp으로 매장 내부를 3D 시뮬레이션하고, 외부 간판·시트 디자인과 시공 견적용 도면 작성, 견적 진행까지 직접 담당했습니다.'
          },
          sim: {
            tool: 'SketchUp', caption: '3D 매장 시뮬레이션',
            images: [
              { src: 'assets/img/works/lini/store/suseong-gucheong/3d/view-06-counter-wide.webp', caption: '카운터 · 쇼케이스' },
              { src: 'assets/img/works/lini/store/suseong-gucheong/3d/view-07-overview-front.webp', caption: '매장 전체 · 정면' },
              { src: 'assets/img/works/lini/store/suseong-gucheong/3d/view-01-top-plan.webp', caption: '평면 배치 · 탑뷰' },
              { src: 'assets/img/works/lini/store/suseong-gucheong/3d/view-05-kitchen-overview.webp', caption: '주방 동선' },
              { src: 'assets/img/works/lini/store/suseong-gucheong/3d/view-03-counter-close.webp', caption: '카운터 · 키오스크' },
              { src: 'assets/img/works/lini/store/suseong-gucheong/3d/view-02-kitchen-side.webp', caption: '주방 · 작업대' },
              { src: 'assets/img/works/lini/store/suseong-gucheong/3d/view-04-overview-left.webp', caption: '매장 전체 · 좌측' },
              { src: 'assets/img/works/lini/store/suseong-gucheong/3d/view-09-overview-entrance.webp', caption: '매장 전체 · 입구' },
              { src: 'assets/img/works/lini/store/suseong-gucheong/3d/view-08-front-elevation.webp', caption: '정면 입면' }
            ]
          },
          plan: { src: 'assets/img/works/lini/store/suseong-gucheong/signage-plan.webp', caption: '외관 사인 시공 견적용 도면' },
          photos: [
            { src: 'assets/img/works/lini/store/suseong-gucheong/facade-complete.webp', caption: '완성 파사드' },
            { src: 'assets/img/works/lini/store/suseong-gucheong/exterior.webp', caption: '매장 외관' }
          ] },
        { ko: '서면점', en: 'Seomyeon Store', city: 'Busan', concept: '',
          role: {
            tags: ['3D 매장 시뮬레이션'],
            note: 'SketchUp으로 매장 외관과 내부 레이아웃, 카운터·키오스크 배치를 3D로 시뮬레이션했습니다.'
          },
          sim: {
            tool: 'SketchUp', caption: '3D 매장 시뮬레이션',
            images: [
              { src: 'assets/img/works/lini/store/seomyeon/3d/view-04-counter.webp', caption: '카운터 · 쇼케이스' },
              { src: 'assets/img/works/lini/store/seomyeon/3d/view-02-entrance.webp', caption: '입구 · 카운터' },
              { src: 'assets/img/works/lini/store/seomyeon/3d/view-01-overview.webp', caption: '매장 전체' },
              { src: 'assets/img/works/lini/store/seomyeon/3d/view-03-interior-side.webp', caption: '내부 측면' },
              { src: 'assets/img/works/lini/store/seomyeon/3d/view-05-counter-door.webp', caption: '카운터 · 출입문' }
            ]
          },
          photos: [
            { src: 'assets/img/works/lini/store/seomyeon/exterior.webp', caption: '매장 외관' },
            { src: 'assets/img/works/lini/store/seomyeon/signboard.webp', caption: '간판' },
            { src: 'assets/img/works/lini/store/seomyeon/interior-curtain.webp', caption: '내부 커튼' }
          ] }
      ],
      // 마지막 장면: 동성로 본점 야간 간판 (빈 PACKAGE 자리를 대신함)
      finale: {
        src: 'assets/img/works/lini/finale-night.webp', alt: '불이 켜진 LINI 동성로 본점 간판',
        kicker: 'LINI · Dongseongro Flagship',
        title: ['One brand.', 'Every touchpoint.'],
        line: '로고 한 장에서 시작해 매장의 불빛이 되기까지, LINI가 고객과 만나는 모든 순간을 디자인했습니다.'
      },
      gallery: [],
      links: [
        { label: 'LINI 공식 홈페이지 ↗', url: '리니모찌/index.html' },
        { label: '리니모찌 ↗', url: '리니모찌/linimochi/index.html' }
      ]
    },
    {
      id: 'ownfit',
      category: 'Branding Design',   // Projects 상단 분류 바
      kind: 'work',   // work = 실무 프로젝트 / personal = 개인 프로젝트
      title: 'OWNFIT',
      kicker: 'Sports Brand / Branding / E-commerce',
      year: '2026',
      client: 'OWNFIT — Sports Goods Brand',
      role: 'Brand Designer — Concept to Design (100%)',
      tags: ['Brand Concept', 'Logo', 'Brand Image', 'Product Image', 'Online Store', 'Detail Page'],
      summary: '스포츠 용품 브랜드 OWNFIT의 브랜드 컨셉 기획부터 로고, 브랜드·상품 이미지, 자사몰과 상세페이지까지. 전 디자인 과정을 직접 진행했습니다.',
      cover: '', // TODO: 'assets/img/works/ownfit-cover.jpg'
      sections: [
        { label: 'Overview', body: '스포츠 용품 브랜드 OWNFIT의 브랜드 컨셉 기획부터 로고, 브랜드 이미지, 상품 이미지, 자사몰, 네이버 스마트스토어 상세페이지까지 전 디자인 과정을 직접 진행했습니다.' },
        { label: 'Message', body: 'MOVE BETTER. EVERY DAY. — 안정적인 그립, 충분한 쿠션감, 공간을 해치지 않는 디자인을 하나의 매트에 담았습니다.' },
        { label: 'Outcome', body: '고객이 브랜드를 처음 만나는 순간부터 상품을 구매하는 화면까지 같은 톤으로 이어지도록, 자사몰 ownfit.kr과 스마트스토어를 하나의 시스템으로 정리했습니다.' }
      ],
      gallery: [
        { src: '', label: 'LOGO 4:3', caption: 'Logo — main & variation' },
        { src: '', label: 'PRODUCT 3:4', caption: 'Product image' },
        { src: '', label: 'ONLINE STORE 16:9', caption: 'Online store — PC / Mobile' }
      ],
      links: [{ label: 'ownfit.kr ↗', url: 'https://www.ownfit.kr' }]
    },
    {
      id: 'ryuen',
      category: 'E-commerce Design',   // Projects 상단 분류 바
      kind: 'work',   // work = 실무 프로젝트 / personal = 개인 프로젝트
      title: 'RYUEN',
      kicker: 'Fashion Mall / Detail Page / Marketplace',
      year: '',   // TODO: 진행 연도
      client: 'RYUEN — Fashion Shopping Mall',
      role: 'E-commerce Designer & Mall Operator',
      tags: ['Thumbnail', 'Detail Page', 'Online Store', 'Smart Store', 'PlayAuto 2.0'],
      summary: '의류 쇼핑몰 RYUEN의 자사몰·스마트스토어 썸네일과 상세페이지 디자인, 쇼핑몰 관리부터 플레이오토 2.0을 통한 여러 마켓 통합 관리까지 담당했습니다.',
      cover: '', // TODO: 'assets/img/works/ryuen-cover.jpg'
      sections: [
        { label: 'Overview', body: [
          '의류 쇼핑몰 RYUEN의 자사몰과 스마트스토어에서 상품 썸네일과 상세페이지를 디자인하고 쇼핑몰을 관리했습니다.',
          '플레이오토 2.0으로 쿠팡, 11번가, G마켓, 옥션, 카카오스타일, 카카오스토어, 롯데ON 등 여러 쇼핑몰을 통합적으로 관리했습니다.'
        ] }
      ],
      // Overview 아래 칩 — 운영한 채널
      touchpoints: ['자사몰', '스마트스토어', '쿠팡', '11번가', 'G마켓', '옥션', '카카오스타일', '카카오스토어', '롯데ON'],
      gallery: [
        { src: '', label: 'THUMBNAIL 1:1', caption: 'Product thumbnail' },
        { src: '', label: 'DETAIL PAGE 3:4', caption: 'Detail page' },
        { src: '', label: 'ONLINE STORE 16:9', caption: 'Online store / Smart Store' }
      ]
    },
    {
      id: 'uiux',
      category: 'UI/UX Design',   // Projects 상단 분류 바
      kind: 'personal',   // work = 실무 프로젝트 / personal = 개인 프로젝트
      title: 'UI/UX',
      kicker: 'TWOSOME PLACE App Renewal',
      year: '2025',
      client: 'TWOSOME PLACE (Redesign study)',
      role: 'UI/UX Designer',
      tags: ['UX Research', 'App UI', 'Figma Prototype'],
      summary: '투썸플레이스 앱의 UX/UI 리뉴얼. 현황 분석부터 화면 설계, Figma 프로토타입까지 직접 진행했습니다.',
      cover: 'assets/img/works/twosome-cover.jpg',
      sections: [
        { label: 'Challenge', body: '메뉴 주문부터 이벤트 확인까지, 자주 쓰는 흐름이 여러 단계에 흩어져 있던 앱 경험을 단순하게 정리하는 것.' },
        { label: 'Approach', body: '분석 → 정보 구조 → 와이어프레임 → 하이파이 UI 순으로 설계하고, 브랜드의 레드 톤을 유지한 채 화면 전체를 리뉴얼했습니다.' },
        { label: 'Tools', body: 'UI/UX Design · Photoshop · Illustrator · Figma — 실제로 눌러볼 수 있는 Figma 프로토타입으로 완성했습니다.' }
      ],
      gallery: [
        { src: 'assets/img/works/twosome-detail.jpg', long: true, caption: 'TWOSOME PLACE UX/UI Renewal — full case' }
      ],
      links: [{ label: 'Figma Prototype ↗', url: 'https://www.figma.com/proto/3nzm43Vh4CcFhbALlhXDNA/%ED%88%AC%EC%8D%B8%ED%94%8C%EB%A0%88%EC%9D%B4%EC%8A%A4?page-id=0%3A1&node-id=194-2422&viewport=5967%2C846%2C0.11&t=JY9fvZX1aUpyRYQ3-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=194%3A2422' }]
    },
    {
      id: 'web',
      category: 'Web Design',   // Projects 상단 분류 바
      kind: 'personal',   // work = 실무 프로젝트 / personal = 개인 프로젝트
      title: 'WEB',
      kicker: 'Responsive Web / Publishing / Cafe24',
      year: '2025',
      client: 'Hanwha Solutions · Hansot · Soft Furniture',
      role: 'Web Designer & Publisher',
      tags: ['Responsive Web', 'HTML·CSS', 'JavaScript·jQuery', 'Cafe24'],
      summary: '기획서부터 디자인, 퍼블리싱까지. 기업 홈페이지, 프랜차이즈 리뉴얼, 쇼핑몰 세 개의 웹사이트를 직접 만들고 배포했습니다.',
      cover: 'assets/img/works/hansot-cover.jpg',
      sections: [
        { label: 'Hanwha Solutions', body: '한화솔루션 인사이트 부문 홈페이지를 반응형 웹사이트로 기획·디자인하고 HTML, CSS, JavaScript, jQuery로 퍼블리싱했습니다.' },
        { label: 'Hansot', body: '한솥 홈페이지 리뉴얼 디자인. 메뉴 중심의 정보 구조로 재설계하고 PC와 모바일 화면을 모두 구현했습니다.' },
        { label: 'Soft Furniture', body: '가구 브랜드 Soft Furniture의 카페24 쇼핑몰. 스킨 커스터마이징으로 브랜드 톤에 맞춘 쇼핑 경험을 만들었습니다.' }
      ],
      gallery: [
        { src: 'assets/img/works/hanwha-detail.jpg', long: true, caption: '한화솔루션 인사이트 부문 — Responsive Web' },
        { src: 'assets/img/works/hansot-detail.jpg', long: true, caption: '한솥 — Homepage Renewal' },
        { src: 'assets/img/works/cafe24-detail.jpg', long: true, caption: 'Soft Furniture — Cafe24 Shopping Mall' }
      ],
      links: [
        { label: 'Hanwha — Site ↗', url: 'https://eomchohyeon.github.io/hanwha.github.io/' },
        { label: 'Hanwha — Plan ↗', url: 'https://eomchohyeon.github.io/hanwhapdf/' },
        { label: 'Hansot — Site ↗', url: 'https://eomchohyeon.github.io/hansot/' },
        { label: 'Hansot — Mobile ↗', url: 'https://eomchohyeon.github.io/hansotmobile.github.io/' },
        { label: 'Hansot — Plan ↗', url: 'https://eomchohyeon.github.io/hansotpdf/' },
        { label: 'Soft Furniture ↗', url: 'https://eom4175.cafe24.com/skin-skin1' }
      ]
    },
    {
      id: 'package',
      category: 'Package Design',   // Projects 상단 분류 바
      kind: 'personal',   // work = 실무 프로젝트 / personal = 개인 프로젝트
      title: 'PACKAGE',
      kicker: 'Beverage / Beer / Coffee Package',
      year: '2025',
      client: 'Demisoda · 남행열차 · TWOSOME PLACE (Concept)',
      role: 'Package Designer',
      tags: ['Package', 'Illustration', 'Photoshop', 'Illustrator'],
      summary: '음료, 맥주, 스틱커피. 진열대 위에서 먼저 눈에 들어오는 패키지를 캐릭터와 컬러 시스템으로 풀었습니다.',
      cover: 'assets/img/works/demisoda-cover.jpg',
      sections: [
        { label: 'Demisoda', body: '데미소다 음료 패키지 디자인 2종. 과일 맛마다 컬러를 나누고 캐릭터로 브랜드의 상큼한 인상을 강조했습니다.' },
        { label: '남행열차', body: '남행열차 맥주 4종 패키지 디자인. 직접 그린 일러스트와 한글 타이포그래피로 지역의 이야기를 담았습니다.' },
        { label: 'a-List', body: 'TWOSOME PLACE a-List 스틱커피 패키지 리디자인. 프리미엄 원두의 무드를 담은 브라운 톤 박스 시스템.' }
      ],
      gallery: [
        { src: 'assets/img/works/demisoda-detail.jpg', long: true, caption: '데미소다 음료 패키지 디자인 2종' },
        { src: 'assets/img/works/namhaeng-detail.jpg', long: true, caption: '남행열차 맥주 4종 패키지 디자인' },
        { src: 'assets/img/works/alist-detail.jpg', long: true, caption: 'TWOSOME PLACE a-List Stick Coffee — Redesign' }
      ]
    },
    {
      id: 'graphic',
      category: 'Graphic Design',   // Projects 상단 분류 바
      kind: 'personal',   // work = 실무 프로젝트 / personal = 개인 프로젝트
      title: 'GRAPHIC',
      kicker: 'BI / Logo / Editorial / Banner',
      year: '2025',
      client: '복이덕 · 뭐LAB · Self-initiated',
      role: 'Graphic Designer',
      tags: ['BI', 'Logo', 'Leaflet', 'Event Banner', 'Detail Page'],
      summary: 'BI와 로고, 리플렛, 이벤트 배너까지. 정보를 정확하게 전달하면서도 기억에 남는 그래픽을 만듭니다.',
      cover: 'assets/img/works/bokiduk-cover.jpg',
      sections: [
        { label: '복이덕 BI', body: '떡볶이 브랜드 복이덕의 BI와 상세페이지. 로고부터 메뉴, 판매 페이지까지 하나의 톤으로 연결했습니다.' },
        { label: 'Logo', body: '뭐LAB 로고 디자인. 한글 자소를 왕관 형태의 심볼로 재구성했습니다.' },
        { label: 'Editorial', body: '응급처치 가이드 리플렛(InDesign) — 위급한 순간에도 바로 읽히도록 일러스트와 단계별 정보로 구성. Black Friday 이벤트 배너 4종과 설 이벤트 배너.' }
      ],
      gallery: [
        { src: 'assets/img/works/bokiduk-detail.jpg', long: true, caption: '복이덕 BI 디자인' },
        { src: 'assets/img/works/logo-detail.jpg', long: true, caption: 'Logo Design' },
        { src: 'assets/img/works/leaflet-detail.jpg', long: true, caption: '응급처치 가이드 리플렛' },
        { src: 'assets/img/works/banner-detail.jpg', long: true, caption: 'Black Friday 이벤트 배너 4종 / 설 이벤트 배너' }
      ],
      links: [{ label: '복이덕 상세페이지 ↗', url: 'https://eomchohyeon.github.io/detailpage/' }]
    },
    /* FORM LABS — 나만의 실험실. type: 'lab' 이면 표지/상세가 실험실 레이아웃으로 표시됩니다.
       labs[].url 이 비어 있으면 'IN PREPARATION' 상태로 표시됩니다. */
    {
      id: 'form-labs',
      category: 'Creative Lab',   // Projects 상단 분류 바
      kind: 'personal',   // work = 실무 프로젝트 / personal = 개인 프로젝트
      type: 'lab',
      page: 'form-labs.html', // 클릭 시 상세페이지로 이동
      title: 'FORM LABS',
      kicker: 'Personal Laboratory / 03 Labs',
      year: '2026',
      client: 'Self-initiated',
      role: 'Concept, Design & Code',
      tags: ['Creative Coding', 'Interaction', 'Web'],
      summary: '정해진 형태는 없다. 모든 디자인은 실험에서 시작된다. 브랜드·사인·MBTI를 연구하는 나만의 디자인 실험실.',
      tagline: 'DESIGN IS AN EXPERIMENT.',
      cover: '',
      sections: [
        { label: 'Hypothesis', body: '디자인 과정을 설명하는 대신, 사용자가 직접 반응시키고 조합해 보는 실험으로 만들 수 있을까?' },
        { label: 'Method', body: '비커, 반응 게이지, 시료 번호 같은 실험실의 언어를 UI로 번역하고, 모든 인터랙션을 순수 HTML/CSS/JS로 직접 구현했습니다.' },
        { label: 'Result', body: 'FORM LABS 허브를 입구로, 세 개의 독립된 실험실 — BRAND · SIGN · MBTI — 이 운영 중입니다.' }
      ],
      labs: [
        {
          code: 'LAB / 001',
          name: 'BRAND LAB',
          subject: 'Brand Identity Research',
          text: '브랜드의 성격을 시료로 넣고 반응시켜, 이름·컬러·형태가 결합된 아이덴티티를 추출하는 실험실.',
          url: 'https://eomchohyeon.github.io/form-lab/brand-lab.html'
        },
        {
          code: 'LAB / 002',
          name: 'SIGN LAB',
          subject: 'Signature & Vector Research',
          text: '이름을 입력하면 나만의 서명과 벡터 사인을 연구·생성하는 실험실.',
          url: 'https://eomchohyeon.github.io/form-lab/sign-lab.html'
        },
        {
          code: 'LAB / 003',
          name: 'MBTI LAB',
          subject: 'Human Reaction Research',
          text: '두 사람의 MBTI 선호 지표를 혼합해 관계의 화학 반응을 시각화하는 창작 실험실.',
          url: 'https://eomchohyeon.github.io/form-lab/chemistry-lab.html'
        }
      ],
      link: 'https://eomchohyeon.github.io/form-lab/',
      linkLabel: 'Enter FORM LABS ↗'
    }
  ]
};
