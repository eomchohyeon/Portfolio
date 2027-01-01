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

  // 자기소개서 (About 의 버튼으로 여는 떠 있는 창)
  //  downloads: 파일을 바꾸려면 같은 이름으로 덮어쓰거나 경로를 수정하세요
  letter: {
    label: 'SYS.03 / Self Introduction',
    title: ['Self', 'Introduction'],
    name: '엄초현', english: 'EOM CHOHYEON',
    role: '브랜딩 · UI/UX · 웹디자인',
    portrait: 'assets/img/portrait-letter.jpg',
    headline: '브랜드의 시작부터 성장까지, 디자인으로 연결합니다.',
    intro: '사람에 대한 이해를 바탕으로 브랜드의 방향을 설계하고, 디자인과 기술로 실제 비즈니스를 구현하는 디자이너입니다.',
    facts: [
      ['Background', '대구대학교 재활심리학과'],
      ['Role', 'UI/UX · 웹 · 그래픽 · 브랜딩 디자이너'],
      ['Brands', 'RYUEN / LINI MOCHI / OWNFIT'],
      ['Training', '디자인 · 개발 교육 5개 과정 이수']
    ],
    sections: [
      {
        en: 'About me', ko: '성장 과정',
        lead: '사람을 이해하는 일에서 디자인을 시작했습니다.',
        body: [
          '심리학을 전공하며 사람의 행동과 사고방식에 관심을 가져왔습니다. 사용자의 입장에서 문제를 바라보는 습관은 보기 좋은 것을 넘어, 실제로 필요한 경험을 설계하는 디자인으로 저를 이끌었습니다.',
          '학생회 임원과 부과대로 활동하며 서로 다른 의견을 조율하고 공동의 목표를 이끌어내는 과정에서 소통과 책임감의 중요성을 배웠습니다.',
          '이후 그래픽디자인, 웹퍼블리싱, UI/UX 교육을 차례로 이수했습니다. 특히 720시간의 웹퍼블리셔 · UI/UX · 웹디자인 양성 과정에서 투썸플레이스 UI/UX, 한화솔루션 · 한솥도시락 웹사이트 리디자인 등의 프로젝트를 진행하며 기획부터 화면 설계, 웹 구현까지 이어지는 흐름을 익혔습니다.',
          '최근에는 소프트웨어 개발 실무 과정과 생성형 AI 기반 웹 서비스 개발(바이브코딩) 과정까지 이수하며, 디자인을 직접 작동하는 서비스로 만드는 기술의 폭을 넓히고 있습니다.'
        ]
      },
      {
        en: 'Experience', ko: '주요 실무 경험',
        lead: '브랜드의 시작부터 운영까지, 전 과정을 직접 경험했습니다.',
        body: ['주식회사 류엔에서 디자이너로 근무하며 패션 쇼핑몰 RYUEN, 디저트 브랜드 리니모찌(LINI MOCHI), 스포츠 브랜드 온핏(OWNFIT)의 브랜딩과 디자인을 담당했습니다.'],
        cards: [
          { name: 'LINI MOCHI', ko: '디저트 브랜드', text: '로고, 패키지, 메뉴판, 홍보물부터 매장 공간, 웹사이트, SNS까지 온·오프라인 전반을 디자인했습니다. 직영점과 백화점 팝업스토어 운영에 필요한 디자인을 맡아, 어느 접점에서든 같은 브랜드 경험이 전달되도록 했습니다.', tags: ['Brand Identity', 'Package', 'Space', 'Web · SNS'] },
          { name: 'OWNFIT', ko: '스포츠 브랜드', text: '스포츠용품과 의류의 브랜드 기획, 제품·패키지 디자인, 상세페이지, 자사몰 구축과 온라인 채널 운영을 담당했습니다. 중국 현지 공장 방문에 동행해 샘플 검토부터 생산, 상품화까지의 과정을 직접 경험했습니다.', tags: ['Brand Planning', 'Product', 'Detail Page', 'E-Commerce'] },
          { name: 'RYUEN', ko: '패션 쇼핑몰', text: '자사몰과 스마트스토어의 상품 썸네일과 상세페이지를 디자인하고 쇼핑몰을 관리했습니다. 플레이오토 2.0으로 쿠팡, 11번가, G마켓, 옥션, 카카오스타일, 카카오스토어, 롯데ON 등 여러 마켓을 통합 관리했습니다.', tags: ['Thumbnail', 'Detail Page', 'Online Store', 'PlayAuto 2.0'] }
        ],
        after: '이 경험으로 디자인이 결과물을 만드는 일을 넘어, 브랜드의 방향과 제품의 경쟁력, 고객 경험을 잇는 일이라는 것을 배웠습니다.'
      },
      {
        en: 'Competency', ko: '직무 역량 및 차별점',
        lead: '디자인을 실제로 작동하는 결과물로 만듭니다.',
        body: ['저의 강점은 디자인을 특정 매체에 한정하지 않고, 브랜드에 필요한 결과물을 직접 기획하고 구현할 수 있다는 점입니다.'],
        rows: [
          ['Design & Build', 'Photoshop, Illustrator, Figma로 그래픽과 UI/UX를 디자인하고, HTML·CSS·JavaScript로 직접 퍼블리싱합니다.'],
          ['Commerce', '카페24 자사몰 구축·운영과 네이버 스마트스토어, 쿠팡, 11번가, G마켓 등 채널 운영 경험으로 디자인이 판매와 고객 경험으로 이어지는 구조를 이해합니다.'],
          ['Space & Print', 'SketchUp 공간 디자인, 제품 패키지 설계, 인쇄물 제작까지 디지털과 오프라인을 아우릅니다.'],
          ['AI Workflow', 'Claude, ChatGPT, VS Code, GitHub로 생성형 AI와 바이브코딩을 활용해 콘텐츠 제작과 웹 구현의 효율을 높이고 있습니다. 새로운 기술은 실무에 맞는 방식으로 적용해 완성도와 생산성을 함께 끌어올립니다.']
        ]
      },
      {
        en: 'Work attitude', ko: '업무 태도 및 문제 해결',
        lead: '맡은 범위를 넘어, 필요한 해결책을 먼저 고민합니다.',
        body: [
          '실무에서는 정해진 디자인뿐 아니라 브랜드 운영 중 생기는 문제를 찾아 해결하는 경험을 쌓았습니다. 제품 제작 중의 수정 사항, 채널별 운영 환경, 디자인과 생산 사이의 차이를 고려해 상황에 맞는 방법을 찾았습니다.',
          '입사 1개월 차에는 웹디자이너의 회사 생활을 담은 브이로그 릴스를 직접 만들어 한 달 만에 인스타그램 팔로워 1,000명을 모으며, 사람들이 반응하는 콘텐츠를 기획하는 감각도 익혔습니다.',
          '여러 업무가 동시에 진행될 때는 우선순위를 정하고 목적과 진행 상황을 정리해 효율적으로 관리합니다. 새로운 분야도 필요한 지식을 스스로 익혀 업무에 바로 적용합니다.',
          '디자인의 완성도와 함께 일정, 비용, 제작 가능성, 고객 경험까지 실제 업무에 영향을 주는 요소를 함께 보며 책임감 있게 일합니다.'
        ]
      },
      {
        en: 'Vision', ko: '지원 동기 및 입사 후 포부',
        lead: '브랜드의 가치를 설계하고, 함께 성장하는 디자이너가 되겠습니다.',
        body: [
          '디자인은 브랜드의 정체성을 표현하는 것을 넘어 고객과 브랜드의 관계를 만들고, 기업의 성장에 기여하는 수단이라고 생각합니다. 브랜드 기획부터 그래픽, UI/UX, 웹 구축, 제품 개발과 온라인 운영까지 경험하며 디자인과 비즈니스가 하나로 연결되어 있다는 것을 배웠습니다.',
          '앞으로는 체계적인 디자인 환경에서 다양한 구성원과 협업하며 전문성을 키우고 싶습니다. 사용자의 요구와 브랜드의 방향을 정확히 이해하고, 이를 일관된 디자인으로 구현해 조직의 목표에 기여하겠습니다.',
          '장기적으로는 브랜드의 전략과 아이덴티티, 고객 경험 전반을 설계하는 브랜딩 디자이너로 성장하고자 합니다.'
        ]
      }
    ],
    skills: [
      ['Branding', '브랜드 기획 및 BI/BX 디자인'],
      ['UI/UX', '사용자 경험 및 인터페이스 설계'],
      ['Web Design', '웹디자인 및 웹퍼블리싱'],
      ['Graphic Design', '패키지, 인쇄물 및 홍보 콘텐츠'],
      ['E-Commerce', '자사몰 및 온라인 판매 채널 운영'],
      ['AI & Technology', '생성형 AI 및 바이브코딩']
    ],
    // 학력 · 교육 · 자격 (사람인 이력서 기준)
    history: [
      ['Education', '학력', [
        ['2021.03–2025.02', '대구대학교 재활심리학과 졸업']
      ]],
      ['Training', '교육 이수', [
        ['2024.08–2025.10', '그린컴퓨터아트학원 · 일러스트 활용 및 그래픽 디자인 과정'],
        ['2024.10–2024.11', '이음컴퓨터디자인학원 · 웹퍼블리셔 활용 과정'],
        ['2024.12–2025.06', '영진직업전문학교 · 웹퍼블리셔 · UI/UX · 웹디자인 양성 과정 (720시간)'],
        ['2026.02–2026.03', '코리아IT아카데미 · 소프트웨어 개발 및 정보시스템 실무 과정'],
        ['2026.11–2026.12', 'SBS아카데미컴퓨터AIX학원 · 생성형 AI 기반 웹 서비스 기획 및 개발 (Vibe Coding)']
      ]],
      ['Certification', '자격', [
        ['2025.10', '컴퓨터활용능력 2급'],
        ['2025.06', '정보처리기사 필기 합격'],
        ['2025.04', '웹디자인개발기능사'],
        ['2025.04', '컴퓨터그래픽스운용기능사'],
        ['2025.01', 'GTQ 일러스트 1급'],
        ['2024.08', 'GTQ 포토샵 1급'],
        ['2023.12 · 2024.01', 'ITQ A등급 (아래한글 · 파워포인트)']
      ]]
    ],
    closing: '읽어주셔서 감사합니다.',
    downloads: [
      { type: 'PDF', src: 'assets/doc/eom-chohyeon-self-introduction.pdf' },
      { type: 'PNG', src: 'assets/doc/eom-chohyeon-self-introduction.png' },
      { type: 'JPG', src: 'assets/doc/eom-chohyeon-self-introduction.jpg' }
    ]
  },

  about: {
    portrait: 'assets/img/portrait-full.jpg',
    // 시스템 메타데이터 (디코딩 효과로 등장)
    sys: ['SYS.02 / About me', 'System active', 'EOM CHOHYEON', 'Multidisciplinary designer'],
    // 메인 타이틀: *단어* = 강조
    title: ['Design is my *core*.', 'Tech is my *extension*.'],
    heading: '브랜드를 설계하고, 경험을 구현하며, 비즈니스의 가치를 확장합니다.',
    body: [
      '브랜딩, UI/UX, 웹디자인과 그래픽 디자인을 아우르는 디자이너 엄초현입니다. 브랜드 아이덴티티 구축부터 제품 기획, 패키지 디자인, 웹사이트 구현 및 커머스 운영까지 경험하며 디자인이 실제 비즈니스로 연결되는 전 과정을 이해하고 있습니다.',
      '디자인과 기술의 경계를 넘어 생성형 AI, 바이브코딩, 3D 디자인, 인터랙티브 웹을 탐구합니다. 다양한 AI 도구와 개발 환경을 실무에 접목하여 작업의 효율과 표현의 가능성을 확장하고, 아이디어를 실제로 작동하는 결과물로 구현합니다.',
      '디자인 밖의 영역에서도 사람들이 반응하는 콘텐츠를 만듭니다. 입사 1개월 차에 웹디자이너의 회사 생활을 담은 브이로그 릴스를 만들어 한 달 만에 인스타그램 팔로워 1,000명을 모았습니다.'
    ],
    // About 의 '자기소개서 보기' 버튼 → 아래 letter 를 떠 있는 창으로 엽니다
    letterButton: { label: 'Self Introduction', ko: '자기소개서 보기' },
    keys: ['Brand Identity', 'UI/UX & Web', 'Graphic Design', 'AI & Creative Coding'],
    experience: [
      '브랜드 기획 및 BI · 로고 · 패키지 통합 브랜딩',
      '브랜드 로고, 슬로건 및 제품 네이밍 기획',
      'Cafe24 자사몰 구축 및 UI 커스터마이징',
      '상세페이지, 썸네일, 프로모션 배너 제작',
      '제품 패키지 · 칼선 · 슬리브, 의류 행택 · 라벨 제작',
      '신세계 · 롯데백화점 팝업스토어 디자인 기획 (약 6회)',
      '지자체 연계 선물세트 기획 및 디자인 (ODM 생산)',
      'SketchUp 매장 인테리어 디자인 및 3D 모델링',
      '중국 제조공장 방문, 샘플부터 본생산까지 참여',
      '플레이오토 기반 멀티채널 통합 운영',
      '생성형 AI 상업 이미지 및 SNS 마케팅 콘텐츠',
      '인스타그램 릴스 브이로그 제작 (팔로워 1,000명)'
    ],
    // 프로필 정보: [그룹명, 한국어 설명, [[항목, 값]]]
    //  값: 'A / B / C' = 키워드 나열, 배열 = 목록, ['라벨', '값'] = 용도별 구분
    spec: [
      ['Capability', '핵심 분야', [
        ['Discipline', 'Branding / UI·UX / Web Design / Graphic Design / Package Design / Editorial Design / 3D Design / Content Marketing']
      ]],
      ['Toolkit', '도구 및 기술', [
        ['Design Tools', 'Figma / Photoshop / Illustrator / InDesign / Adobe XD'],
        ['3D & Motion', 'SketchUp / After Effects / Premiere Pro / CapCut'],
        ['Development', 'HTML / CSS / JavaScript / jQuery / Web Publishing / VS Code / Git · GitHub / Supabase'],
        ['AI & Technology', [
          ['AI Assistant', 'ChatGPT / Claude / Gemini'],
          ['AI Image Generation', 'Nano Banana'],
          ['AI Coding', 'Claude / Codex'],
          'Vibe Coding / Creative Coding / Generative AI'
        ]],
        ['Productivity', 'Notion / Project Management / AI Workflow'],
        ['Commerce', 'Cafe24 / Naver Smart Store / Coupang · Rocket Growth / 11st / Gmarket / Kakao Shopping / Zigzag / Ably / PlayAuto']
      ]],
      ['Background', '학력 · 교육 · 자격', [
        ['Education', '대구대학교 재활심리학과 졸업 (2021.03–2025.02)'],
        ['Training', [
          ['2024.08–2025.10', '그린컴퓨터아트학원 · 일러스트 활용 및 그래픽 디자인 과정'],
          ['2024.10–2024.11', '이음컴퓨터디자인학원 · 웹퍼블리셔 활용 과정'],
          ['2024.12–2025.06', '영진직업전문학교 · 웹퍼블리셔 · UI/UX · 웹디자인 양성 과정 (720시간)'],
          ['2026.02–2026.03', '코리아IT아카데미 · 소프트웨어 개발 및 정보시스템 실무 과정'],
          ['2026.11–2026.12', 'SBS아카데미컴퓨터AIX학원 · 생성형 AI 기반 웹 서비스 기획 및 개발 (Vibe Coding)']
        ]],
        ['Certifications', [
          ['2025.10', '컴퓨터활용능력 2급'],
          ['2025.04', '웹디자인개발기능사'],
          ['2025.04', '컴퓨터그래픽스운용기능사'],
          ['2025.01', 'GTQ 일러스트 1급'],
          ['2024.08', 'GTQ 포토샵 1급'],
          ['2023.12 · 2024.01', 'ITQ A등급 (아래한글 · 파워포인트)']
        ]],
        ['Exam Passed', '정보처리기사 필기 합격 (2025.06)']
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

  /* 마케팅 — 입사 1개월 차에 운영한 회사 생활 브이로그 릴스.
     원본 .mov 는 assets/video/ 에 두고(커밋 X), 웹용으로 줄인 mp4 · 표지(webp)는 assets/video/reels/ 에 있습니다. */
  marketing: {
    category: 'Marketing',   // Projects 안의 분류 이름 (맨 끝에 붙습니다)
    kicker: 'Content Marketing · Instagram Reels',
    title: ['입사 한 달,', '팔로워 1,000명.'],
    note: '입사 1개월 차에 웹디자이너의 회사 생활을 담은 브이로그 릴스를 만들어 한 달 만에 팔로워 1,000명을 모았습니다. 이후 이렇게 모인 팔로워를 바탕으로 계정을 회사에 도움이 되는 계정으로 전환해, 개인 콘텐츠로 얻은 관심이 회사로 이어지도록 했습니다.',
    // 기획 → 성장 → 전환 흐름
    flow: [
      { en: 'Plan', ko: '기획 · 제작', text: '웹디자이너의 회사 생활을 브이로그 릴스로 직접 기획하고 만들었습니다.' },
      { en: 'Grow', ko: '성장', text: '한 달 만에 팔로워 1,000명을 모았습니다.' },
      { en: 'Switch', ko: '전환', text: '모인 팔로워를 바탕으로 회사에 도움이 되는 계정으로 전환했습니다.' }
    ],
    stats: [
      { value: '1,000', label: 'Followers', ko: '한 달 만에 모은 팔로워' },
      { value: '1', unit: 'month', label: 'Period', ko: '입사 1개월 차에 시작' }
    ],
    series: '웹디자이너 회사 생활 VLOG',
    reels: [1, 2, 3, 4, 5, 6, 7, 8].map(n => ({ src: `assets/video/reels/reel-0${n}.mp4`, poster: `assets/video/reels/reel-0${n}.webp`, title: `VLOG ${String(n).padStart(2, '0')}` }))
  },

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
        hero: { src: 'assets/img/works/lini/giftset/box-6-mockup.webp', caption: '6구 선물세트 패키지 목업',
          // 살아있는 3D 상자: 모찌가 하나씩 담기고, 다 담기면 드래그로 360° 회전
          box3d: { symbol: 'assets/img/works/lini/symbol.png',
            pouches: ['01-dongseongro', '02-kimkwangseok', '03-seomun', '04-modern-alley', '05-yangnyeongsi', '06-gyodong'].map(n => `assets/img/works/lini/giftset/pouch-${n}.webp`) } },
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
      // 겨울 시즌 오뎅바: 일본식 오뎅바 컨셉의 겨울 시즌 메뉴 (사용자 확인 사항 — 날짜는 확인 전이라 넣지 않음)
      oden: {
        label: 'Winter Season · おでん',
        title: '겨울이 오면, 리니에 오뎅바가 열립니다.',
        sub: 'LINI 어묵탕 — 冬はやっぱり、おでん。',
        note: '찬 바람이 불기 시작하면, 리니는 달콤한 모찌 곁에 따뜻한 오뎅 한 그릇을 더합니다. 생과일 디저트의 밝은 빨강은 잠시 내려두고, 일본식 오뎅바의 크라프트지와 붉은 라인으로 갈아입었습니다. 포스터와 오시나가키 메뉴판, 재료마다 거는 메뉴 카드까지 같은 결로 맞춰, 계절에 따라 모습은 바뀌어도 리니다움은 그대로 이어지도록 디자인했습니다.',
        tags: ['일본식 오뎅바 컨셉', '포스터', '오시나가키 메뉴판', '개별 메뉴 카드'],
        poster: { src: 'assets/img/works/lini/oden/poster.webp', caption: '오뎅바 포스터 · LINI 어묵탕' },
        board: { src: 'assets/img/works/lini/oden/oshinagaki.webp', caption: '오시나가키 · 전체 메뉴판' },
        // 개별 메뉴 카드 — ja/ko/수량/가격은 카드에 적힌 그대로
        cards: [
          { src: 'assets/img/works/lini/oden/tags/daikon.webp', ja: '大根', ko: '무', qty: '1개', price: 2000 },
          { src: 'assets/img/works/lini/oden/tags/yude-tamago.webp', ja: 'ゆで卵', ko: '삶은 계란', qty: '1개', price: 1000 },
          { src: 'assets/img/works/lini/oden/tags/hiraten-kushi.webp', ja: '平天串', ko: '사각 꼬치 어묵', qty: '1개', price: 1000 },
          { src: 'assets/img/works/lini/oden/tags/aburaage-kamaboko.webp', ja: '油揚げ包みかまぼこ', ko: '유부 삼각 어묵', qty: '3개', price: 2000 },
          { src: 'assets/img/works/lini/oden/tags/satsuma-age.webp', ja: 'さつま揚げ', ko: '사츠마아게', qty: '1개', price: 1500 },
          { src: 'assets/img/works/lini/oden/tags/botan-chikuwa.webp', ja: 'ぼたんちくわ', ko: '야끼치꾸와', qty: '1개', price: 2000 },
          { src: 'assets/img/works/lini/oden/tags/ika-maki.webp', ja: 'いか巻き', ko: '이카마끼', qty: '1개', price: 2000 },
          { src: 'assets/img/works/lini/oden/tags/cheese-kamaboko.webp', ja: '3種のチーズかまぼこ', ko: '트리플 치즈 어묵', qty: '1개', price: 1500 },
          { src: 'assets/img/works/lini/oden/tags/gyusuji-kushi.webp', ja: '牛すじ串', ko: '스지 꼬치', qty: '1개', price: 3500 },
          { src: 'assets/img/works/lini/oden/tags/harusame-kinchaku.webp', ja: '春雨入り巾着', ko: '당면 유부주머니', qty: '1개', price: 1500 },
          { src: 'assets/img/works/lini/oden/tags/kinugoshi-atsuage.webp', ja: '絹ごし厚揚げ', ko: '연두부 튀김', qty: '2개', price: 2000 },
          { src: 'assets/img/works/lini/oden/tags/tamagoyaki.webp', ja: '玉子焼き', ko: '계란말이', qty: '1개', price: 2200 },
          { src: 'assets/img/works/lini/oden/tags/mochi-kushi.webp', ja: '韓国もち串', ko: '물떡', qty: '1개', price: 1000 },
          { src: 'assets/img/works/lini/oden/tags/kuro-konnyaku.webp', ja: '黒こんにゃく', ko: '흑곤약', qty: '1개', price: 900 },
          { src: 'assets/img/works/lini/oden/tags/musubi-shirataki.webp', ja: '結びしらたき', ko: '실곤약', qty: '2개', price: 1000 }
        ],
        // photos[0] = 인트로 배경(매장 외관), 나머지 = 인트로 안의 매장 사진
        photos: [
          { src: 'assets/img/works/lini/oden/store-front.webp', caption: '오뎅바를 연 매장 외관' },
          { src: 'assets/img/works/lini/oden/store-window-left.webp', caption: '창가에 건 포스터와 메뉴 카드' },
          { src: 'assets/img/works/lini/oden/store-window-right.webp', caption: '창가에 건 메뉴 카드' }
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
      website: { url: 'lini-site/index.html', host: 'eomchohyeon.github.io/Portfolio/lini-site', title: 'LINI 공식 홈페이지' },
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
        { label: 'LINI 공식 홈페이지 ↗', url: 'lini-site/index.html' },
        { label: '리니모찌 ↗', url: 'lini-site/linimochi/index.html' }
      ]
    },
    {
      id: 'ownfit',
      category: 'Branding Design',   // Projects 상단 분류 바
      kind: 'work',   // work = 실무 프로젝트 / personal = 개인 프로젝트
      theme: 'ownfit',
      title: 'OWNFIT',
      kicker: 'Sports Brand / Compact Roll Mat / E-commerce',
      year: '2026',
      client: 'OWNFIT — Sports Goods Brand',
      role: 'Brand Designer — Concept to Design (100%)',
      tags: ['Brand Concept', 'Logo', 'Product Development', 'Package', 'Detail Page', 'Online Store'],
      summary: '스포츠 용품 브랜드 OWNFIT의 대표 제품 컴팩트 롤매트를 중심으로, 브랜드 기획부터 제품 개발, 패키지, 상세페이지, 자사몰까지 직접 디자인했습니다.',
      lead: '대표 제품 컴팩트 롤매트를 중심으로, 브랜드 기획부터 제품 개발 · 패키지 · 상세페이지 · 자사몰까지 직접 디자인했습니다.',
      cover: 'assets/img/works/ownfit/cover.jpg',
      slogan: ['MAKE YOUR', 'OWN FIT.'],
      // 첫 화면 (흰 로고 + 대표 이미지)
      ofHero: { logo: 'assets/img/works/ownfit/logo-white.webp', img: 'assets/img/works/ownfit/hero-yoga.webp', alt: 'OWNFIT 컴팩트 롤매트 위에서 스트레칭하는 모습', tagline: 'MAKE YOUR OWN FIT.', product: 'Compact Roll Mat' },
      sections: [
        { label: 'Overview', body: [
          '스포츠 용품 브랜드 OWNFIT의 브랜드 기획부터 로고, 제품 개발, 패키지, 상세페이지, 자사몰까지 전 과정을 디자인했습니다.',
          '대표 제품인 컴팩트 롤매트는 제품 발굴과 중국 현지 공장 방문부터 샘플, 본생산, 판매 페이지까지 한 흐름으로 직접 진행했습니다.'
        ] },
        { label: 'Message', body: 'MAKE YOUR OWN FIT. — "집이, 나만의 운동 공간이 되다." 넓게 펼치고 간편하게 말아 보관하는 롤매트로 브랜드의 메시지를 전했습니다.' },
        { label: 'Outcome', body: '고객이 브랜드를 처음 만나는 순간부터 상품을 구매하는 화면까지 같은 톤으로 이어지도록, 제품 · 패키지 · 리플렛 · 상세페이지 · 자사몰 ownfit.kr을 하나의 시스템으로 정리했습니다.' }
      ],
      touchpoints: ['브랜드 기획', '로고', '제품 개발', '패키지', '리플렛', '상세페이지', '자사몰', '콜라보 콘텐츠'],
      // OWNFIT 전용 블록
      of: {
        logo: {
          title: '한 줄로 읽히는 로고',
          note: '매트, 가방, 패키지, 상세페이지까지 같은 로고 한 줄로 이어지도록 화이트 · 블랙 두 가지 버전으로 정리했습니다.',
          white: 'assets/img/works/ownfit/logo-white.webp', black: 'assets/img/works/ownfit/logo-black.webp', tagline: 'MAKE YOUR OWN FIT.'
        },
        product: {
          title: 'Compact Roll Mat',
          note: '넓게 펼쳐 운동하고, 끝나면 말아서 세워 두는 매트. 제품 촬영과 보정을 직접 진행하고, 촬영한 제품 컷을 바탕으로 AI를 활용해 제품이 놓이는 공간과 쓰는 장면을 연출 사진으로 만들었습니다.',
          credit: [['Shoot', '제품 직접 촬영'], ['Retouch', '보정'], ['AI', '연출 사진 제작']],
          images: [
            { src: 'assets/img/works/ownfit/mat-sunlight.webp', caption: '햇살이 드는 공간에 펼친 매트' },
            { src: 'assets/img/works/ownfit/mat-bjj.webp', caption: '주짓수 · 홈트레이닝 사용 장면' },
            { src: 'assets/img/works/ownfit/mat-top.webp', caption: '탑뷰' },
            { src: 'assets/img/works/ownfit/mat-closeup.webp', caption: '타타미 패턴 표면' },
            { src: 'assets/img/works/ownfit/mat-room.webp', caption: '원룸에 깔아 둔 모습' },
            { src: 'assets/img/works/ownfit/mat-white.webp', caption: '제품 단독컷', wide: true, pos: '60% 78%' },
            { src: 'assets/img/works/ownfit/bag-studio.webp', caption: '캐리백 연출 · 스튜디오', wide: true, pos: '50% 66%' },
            { src: 'assets/img/works/ownfit/bag-load.webp', caption: '캐리백 연출 · 차량 적재', wide: true, pos: '50% 50%' }
          ]
        },
        process: {
          title: '기획부터 본생산까지',
          note: '제품을 고르는 단계부터 판매 페이지까지 직접 이어서 진행했습니다.',
          steps: [
            ['제품 발굴 · 선정', '브랜드 방향에 맞는 제품을 찾고 선정'],
            ['소재 · 규격 검토', '밀도, 경도, 두께, 사이즈 검토'],
            ['샘플 디자인', '샘플 디자인과 제작 사양 정리'],
            ['중국 현지 공장 방문', '제조 환경과 생산 공정 확인, 제조업체 협의'],
            ['디자인 수정 · 본생산', '샘플 확인 후 수정, 본생산 진행'],
            ['출시 준비', '패키지, 리플렛, 상세페이지, 자사몰 제작']
          ]
        },
        detail: {
          title: '컴팩트 롤매트',
          note: '고객이 궁금해할 순서대로 공간 → 사용법 → 소재 → 인증 → 보관 → 이동 → 액세서리를 배치했습니다. 목차를 누르면 해당 부분으로 이동합니다.',
          src: 'assets/img/works/ownfit/detail-rollmat.jpg',
          toc: [
            ['넓게 운동할 수 있는 컴팩트 롤매트', .063],
            ['한번에 펼치고 한번에 정리', .1955],
            ['높은 밀도와 경도', .2255],
            ['품질 · 안전성 인증 (KCL)', .324],
            ['타타미 패턴 매트', .365],
            ['콤팩트한 롤링 보관', .404],
            ['이동까지 가능한 매트', .482],
            ['논슬립 패드', .563]
          ]
        },
        // 판매 중인 두 번째 제품 — HEAT CORE 의류 (상세페이지 전체)
        suit: {
          nav: 'Heat Core', label: 'HEAT CORE · 의류', status: '판매 중',
          title: 'HEAT CORE 의류',
          note: '운동할 때 입는 HEAT CORE 의류를 "내 속도에 맞춘 운동"이라는 메시지로 풀었습니다. 착용 포인트, 소재 · 시험 자료, 착용 가이드, 사이즈 · 관리 순서로 상세페이지를 구성했습니다.',
          src: 'assets/img/works/ownfit/detail-suit.jpg', alt: 'OWNFIT HEAT CORE 의류 상세페이지 전체', frame: 'HEAT CORE 의류 상세페이지 — 스크롤해서 보기',
          toc: [
            ['오늘의 운동에 OWNFIT을 더하다', 0],
            ['운동복을 고르는 기준', .0293],
            ['OWN YOUR PACE · 운동별 활용', .1606],
            ['착용 포인트 · 체열 유지', .2291],
            ['안쪽 소재 · 신축성', .4127],
            ['착용 가이드 · 실루엣', .6049],
            ['S 사이즈 특가 · 팀 커스텀', .6714],
            ['관리 · 사이즈 안내', .7669]
          ]
        },
        pack: {
          title: '직접 만든 칼선으로, 실제 박스까지',
          note: '두 가지 사이즈의 박스 칼선을 직접 설계하고, 그 칼선 그대로 실제 박스를 제작했습니다. 사용 방법을 담은 리플렛도 같은 톤으로 디자인했습니다.',
          // 칼선 → 실제 제작 박스
          dieline: {
            lines: [
              { src: 'assets/img/works/ownfit/package-large.webp', caption: '컴팩트 롤매트 박스 칼선 · 35 × 35 × 121.5 cm' },
              { src: 'assets/img/works/ownfit/package-small.webp', caption: '컴팩트 라이트 롤매트 박스 칼선' }
            ],
            made: { src: 'assets/img/works/ownfit/package-made.webp', caption: '칼선으로 제작한 실제 박스 · 컴팩트 / 컴팩트 라이트' },
            // 360° 목업: 칼선 이미지의 네 면(x 시작점, 면 너비, 본체 y, 본체 높이 — 원본 px)
            box: [
              { name: '컴팩트 롤매트', src: 'assets/img/works/ownfit/package-large.webp', iw: 1586, x: 155, pw: 325.5, y: 341, ph: 1130, scale: 1 },
              { name: '컴팩트 라이트 롤매트', src: 'assets/img/works/ownfit/package-small.webp', iw: 1578, x: 184, pw: 308, y: 367, ph: 1070, scale: .86 }
            ]
          },
          // 반으로 접힌 리플렛 목업 — 누르면 펼쳐짐 (겉면/속지 이미지를 반씩 사용)
          leaflet: {
            outer: 'assets/img/works/ownfit/leaflet-front.webp', inner: 'assets/img/works/ownfit/leaflet-back.webp',
            title: '반으로 접힌 2단 리플렛',
            note: '앞면에는 브랜드 메시지를, 안쪽에는 사용 방법과 관리 · 주의사항을 담았습니다. 눌러서 펼치고, 한 번 더 누르면 뒷면까지 넘겨 볼 수 있어요.'
          }
        },
        lineup: {
          title: '저항 밴드 · 요가 필라 제품 디자인',
          note: '롤매트와 같은 OWNFIT 톤으로 저항 밴드 세트와 요가 필라의 제품 디자인과 제품 이미지를 작업했습니다.',
          items: [
            { name: 'Resistance Band', ko: '저항 밴드 5단계 세트', images: [{ src: 'assets/img/works/ownfit/band-studio.webp', caption: '저항 밴드 세트' }, { src: 'assets/img/works/ownfit/band-set-beige.webp', caption: '저항 밴드 · 베이지' }, { src: 'assets/img/works/ownfit/band-set-gray.webp', caption: '저항 밴드 · 그레이' }] },
            { name: 'Yoga Pillar', ko: '요가 필라 60 × 15 cm', images: [{ src: 'assets/img/works/ownfit/pillar.webp', caption: '요가 필라' }] }
          ]
        },
        // 인플루언서 · 운동선수 협업 — 케이스 안의 별도 페이지
        collab: {
          title: ['인플루언서와', '계속 이어지는 협업'],
          note: '롤매트와 HEAT CORE 의류는 운동 인플루언서, 운동선수와 협업을 이어 가는 제품입니다. 협업할 때마다 실제 사용 · 착용 장면을 상세페이지와 콘텐츠로 정리했습니다.',
          influencer: {
            name: '쩜눈이', role: '운동 · 피트니스 인플루언서', product: 'Compact Roll Mat',
            text: '인플루언서가 직접 써 보고 고른 매트라는 메시지를 중심으로 콜라보 상세페이지를 만들고, 같은 촬영 컷으로 논슬립 패드 상세페이지까지 이어지게 구성했습니다.',
            made: ['콜라보 상세페이지', '논슬립 패드 상세페이지', '인터뷰 · 추천 문구 레이아웃'],
            pages: [
              { src: 'assets/img/works/ownfit/detail-collab.webp', caption: 'OWNFIT × 쩜눈이 콜라보 상세페이지' },
              { src: 'assets/img/works/ownfit/detail-nonslip.webp', caption: '논슬립 패드 상세페이지 · 쩜눈이 모델 컷' }
            ]
          }
        }
      },
      website: { url: 'https://www.ownfit.kr', host: 'ownfit.kr', title: 'OWNFIT 자사몰' },
      finale: {
        src: 'assets/img/works/ownfit/bag-carry.webp', alt: '캐리백에 매트를 넣어 차로 옮기는 모습',
        kicker: 'OWNFIT · Move with you',
        title: ['Make your', 'own fit.'],
        line: '롤매트 한 장에서 시작해 패키지와 상세페이지, 자사몰까지. 브랜드가 고객의 공간에 닿는 모든 접점을 디자인했습니다.'
      },
      gallery: [],
      links: [{ label: 'ownfit.kr ↗', url: 'https://www.ownfit.kr' }]
    },
    {
      id: 'ryuen',
      category: 'E-commerce Design',   // Projects 상단 분류 바
      kind: 'work',   // work = 실무 프로젝트 / personal = 개인 프로젝트
      title: 'RYUEN',
      theme: 'ry',
      kicker: 'Custom Apparel Mall — Detail Page / Thumbnail / Multi-channel',
      year: '',   // TODO: 진행 연도
      client: 'RYUEN — Custom print apparel',
      role: 'E-commerce Designer & Mall Operator',
      tags: ['Detail Page', 'Thumbnail', 'Online Store', 'Smart Store', 'PlayAuto 2.0'],
      summary: '커스텀 프린트 의류 쇼핑몰 RYUEN의 상세페이지와 썸네일 디자인, 자사몰 구축, 플레이오토 2.0 중심의 멀티채널 운영까지 맡았습니다.',
      lead: '커스텀 프린트 의류 쇼핑몰 RYUEN에서 상세페이지와 썸네일을 디자인하고, 자사몰 구축부터 여러 판매 채널의 통합 운영까지 쇼핑몰 전체를 맡았습니다.',
      cover: 'assets/img/works/ryuen/cover.jpg',
      meta: [['Brand', 'RYUEN — 커스텀 프린트 의류'], ['Role', 'E-commerce Designer & Mall Operator'], ['Scope', '상세페이지 / 썸네일 / 자사몰 / 채널 운영'], ['Channels', '자사몰 (Cafe24) / 스마트스토어 / 쿠팡 / 에이블리 외']],
      sections: [
        { label: 'Overview', body: [
          '단체복과 브랜드 제작, 커스텀 인쇄 의류를 판매하는 쇼핑몰 RYUEN에서 상품 상세페이지와 썸네일 디자인, 쇼핑몰 관리와 운영 체계 구축을 담당했습니다.',
          'Cafe24로 자사몰을 직접 만들고, 네이버 스마트스토어를 주 판매처로 쿠팡·에이블리 등 여러 판매 채널을 플레이오토 2.0에 직접 수집·연결해 한 곳에서 전체 쇼핑몰을 관리했습니다.'
        ] }
      ],
      touchpoints: ['상세페이지', '썸네일', '자사몰 구축 (Cafe24)', '멀티채널 운영', '플레이오토 2.0'],
      ry: {
        main: {
          title: ['사진만 보내면,', '우정티가 되는 페이지'],
          text: '친구 사진으로 만드는 포토 우정 티셔츠 상세페이지. 커스텀 상품은 주문이 어렵게 느껴지기 쉬워서, 주문 방법을 가장 먼저 보여주고 실제 주문 대화 예시와 착용 컷, 번호로 고르는 디자인 메뉴로 이어지도록 구성했습니다.',
          points: [
            ['01', '주문 장벽 낮추기', '“사진 + 디자인 번호만” 한 줄로 주문 방법을 먼저 보여주고, 주문 대화 예시로 과정을 미리 볼 수 있게 했습니다.'],
            ['02', '고르는 재미', '디자인을 번호 메뉴로 모아 한눈에 비교하고, 각 디자인은 한 화면씩 크게 보여줘 고르기 쉽게 했습니다.'],
            ['03', '타깃별 두 가지 톤', '같은 구성 위에 여성용은 파스텔·키치한 Bestie club, 남성용은 카키·라임의 굵은 타이포 Brotherhood로 톤을 나눴습니다.']
          ],
          versions: [
            { key: 'bestie', label: 'Bestie club', sub: '여성 · 파스텔 키치', colors: ['#F42E8B', '#DCD2FA', '#FFF39A', '#14207A'],
              h: [2700, 2700, 2700, 1413, 2700, 2700, 2700, 2907], toc: [['우리 우정, 티 나게 귀엽게', '인트로 · 상품 소개', 0], ['So easy!', '사진 + 디자인 번호만', 1850], ['Photo → T-shirt', '주문 대화 예시', 2790], ['Our dress code', '착용 컷', 5320], ['Pick your mood', '상황별 제안', 7780], ['Design menu', '번호로 고르는 디자인', 8940], ['디자인 상세', '한 화면에 하나씩', 10570], ['Ready, bestie?', '주문 3단계 + 커스텀', 20595], ['Made for us', '마무리', 22160]] },
            { key: 'crew', label: 'Brotherhood', sub: '남성 · 카키 & 라임', colors: ['#D6EE41', '#2F382B', '#F1F0E9', '#1C1E1B'],
              h: [2700, 2700, 2646, 2700, 2700, 2700, 2700, 2574], toc: [['Brotherhood', '인트로 · 말은 짧게, 의리는 길게', 0], ['Keep it simple', '사진 + 디자인 번호만', 1850], ['제작 진행 예시', '주문 대화 예시', 2790], ['팀 드레스코드', '착용 컷', 5320], ['함께하는 순간', '상황별 제안', 7780], ['Choose your crew', '디자인 라인업', 8940], ['디자인 상세', '한 화면에 하나씩', 10570], ['Ready to team up?', '주문 3단계 + 커스텀', 21570], ['One crew. One tee.', '마무리', 23160]] }
          ]
        },
        library: {
          title: ['한 번 만든 구조로,', '여러 상품을 빠르게'],
          text: '테마 티셔츠 상세페이지는 7개 모듈로 나눠 템플릿으로 만들었습니다. 인트로와 착용 컷, 디자인만 상품에 맞게 바꾸고, 컬러 옵션·넥라인과 원단·주문 및 배송·상품 가이드는 그대로 재사용합니다.',
          modules: [['인트로', 1], ['컬러 옵션', 0], ['착용 컷', 1], ['넥라인과 원단', 0], ['티셔츠 디자인', 1], ['주문 및 배송 안내', 0], ['상품 가이드', 0]],
          pages: [
            { key: 'rock', name: '락 페스티벌', desc: '페스티벌 테마 티셔츠 · 모듈 템플릿', h: [2700, 2700, 2700, 2700, 2201], toc: [0, 1489, 1875, 5377, 5953, 10196, 11080] },
            { key: 'fruit', name: '과일 티셔츠', desc: '과일 티셔츠 14종 · 모듈 템플릿', h: [2700, 2700, 2700, 2700, 2708], toc: [0, 1489, 1875, 7123, 7722, 10759, 11643] },
            { key: 'ilove', name: '아이러브', desc: '레터링 티셔츠 · 모듈 템플릿', h: [2700, 2700, 2700, 2700, 2795], toc: [0, 1489, 7932, 8475, 9051, 10856, 11740] },
            { key: 'coolon', name: '류엔 쿨론티', desc: '스포츠 · 가성비 라인 상세페이지', h: [2700, 2700, 2826] },
            { key: 'hood', name: '후드티 1+2', desc: '1+2 프로모션 상품 상세', h: [2700, 2700, 1060] },
            { key: 'pet', name: '반려동물 커스텀', desc: '반려동물 사진으로 만드는 티셔츠', h: [2700, 2700, 2700, 2700, 2700, 2700, 767] }
          ]
        },
        thumb: {
          title: ['같은 규칙으로,', '수십 개의 썸네일'],
          text: '1000×1000 썸네일은 하나의 템플릿으로 통일했습니다. 위치가 고정된 요소에 상품 정보만 바꿔 넣어, 어떤 채널 목록에 섞여도 RYUEN 상품으로 보이게 했습니다.',
          hero: 'assets/img/works/ryuen/thumb-hero.webp',
          rules: [
            ['상품코드 · 서비스 태그', '좌상단 상품코드, 우상단 CUSTOM PRINT 태그', 4.5, 10],
            ['컬러 수 헤드라인', '“N가지” 숫자를 네이비 박스로 강조', 28, 3.5],
            ['착용 컷 + 인쇄 위치', '모델 컷 위 ‘?’ 박스로 원하는 위치 인쇄를 표시', 32.5, 43.5],
            ['YOUR LOGO 영역', '단독 제품 컷에 점선 박스로 커스텀 영역 안내', 60, 33.5],
            ['원단 뱃지', '두께·핏 같은 핵심 특성을 한 줄로', 72.5, 57.5],
            ['상품명 바', '네이비 바에 상품명과 사이즈 범위를 고정', 4.5, 72.5],
            ['컬러칩', '전체 컬러를 칩으로 나열해 바로 비교', 20, 83]
          ],
          items: ['01', '02', '03', '04', '05', '06', '07', '08', '09', '10', '11', '13', '14', '15', '16', '17', '18', '19', '20', '21', '22', '23', 'coolon', '12'].map(n => 'assets/img/works/ryuen/thumb-' + n + '.webp')
        },
        ops: {
          title: ['플레이오토 하나로,', '모든 판매 채널을'],
          text: '판매 채널 계정을 플레이오토 2.0에 직접 수집·연결해 두고, 이를 중심으로 자사몰과 오픈마켓 전체를 관리했습니다. 채널마다 우선순위를 정해 운영했습니다.',
          tiers: [
            ['Own mall', '자사몰', ['자사몰 (Cafe24)'], 'Cafe24로 직접 구축·관리'],
            ['Main', '주 판매처', ['네이버 스마트스토어'], ''],
            ['Second', '다음 순위', ['쿠팡', '에이블리'], ''],
            ['More', '보조 채널', ['11번가', 'G마켓', '옥션', '카카오스타일', '롯데ON'], '']
          ],
          did: [
            ['자사몰 구축', 'Cafe24로 자사몰을 직접 만들고 관리했습니다.'],
            ['채널 연결', '판매 채널 계정을 플레이오토 2.0에 직접 수집·연결했습니다.'],
            ['통합 관리', '플레이오토를 중심으로 전체 쇼핑몰을 한 곳에서 관리했습니다.'],
            ['디자인 자산', '상세페이지와 썸네일을 상품코드 단위로 정리해 관리했습니다.']
          ]
        }
      },
      website: { url: 'ryuen-concept/index.html', host: 'RYUEN — homepage concept', title: '홈페이지 컨셉', head: 'Homepage concept', nav: 'Homepage', open: 'Open concept ↗', note: '실제 운영했던 자사몰 대신, 상세페이지와 썸네일 자산으로 다시 구성한 포트폴리오용 홈페이지 시안입니다.' },
      gallery: []
    },
    /* 복이덕 — 떡볶이 브랜드 BI/BX. Figma 원본(assets/img/works/bokiduk/)으로 섹션을 구성합니다. */
    {
      id: 'bokiduk',
      category: 'BI/BX Design',   // Projects 상단 분류 바
      kind: 'personal',   // work = 실무 프로젝트 / personal = 개인 프로젝트
      title: '복이덕',
      theme: 'bk',
      kicker: 'Tteokbokki Brand — BI / BX',
      year: '2025',
      client: '복이덕 (Brand concept)',
      role: 'Brand Designer',
      tags: ['BI', 'Character', 'Package', 'Leaflet', 'Detail Page'],
      summary: '떡볶이를 MZ세대의 감성으로 다시 풀어낸 브랜드. 로고와 캐릭터부터 패키지, 레시피 리플렛, 상세페이지까지 하나의 톤으로 만들었습니다.',
      lead: '대중적인 분식 메뉴 떡볶이를 MZ세대의 감성과 취향에 맞춰 재해석한 브랜드. 로고, 캐릭터, 패키지, 리플렛, 상세페이지를 하나의 톤앤매너로 설계했습니다.',
      cover: 'assets/img/works/bokiduk/cover.jpg',
      meta: [['Brand', '복이덕 (bokki tteok)'], ['Role', 'Brand Designer'], ['Scope', 'BI / Character / Package / Leaflet / Detail page'], ['Tools', 'Photoshop / Illustrator / Figma']],
      slogan: ['웃음 한 스푼,', '떡볶이에 담다'],
      sections: [
        { label: 'Project Overview', body: ['본 프로젝트는 대중적인 분식 메뉴인 떡볶이를 MZ세대의 감성과 취향에 맞춰 재해석한 브랜드 디자인 작업입니다.', '로고 디자인과 함께 개발된 시그니처 캐릭터는 브랜드의 핵심 정체성을 시각적으로 표현하는 요소로, 떡볶이에 친근하고 따뜻한 이미지를 부여합니다. 캐릭터가 웃고 활기찬 모습을 통해 브랜드가 전달하고자 하는 ‘일상 속의 작은 행복’이라는 메시지를 직관적으로 전달해 소비자와의 감정적 연결을 강화합니다.', '패키지 디자인과 상세페이지는 전체 브랜드 톤앤매너에 맞춰 통일감 있게 구성했으며, 시각적 완성도는 물론 실용성과 전달력도 함께 고려했습니다.'] }
      ],
      bk: {
        logo: { src: 'assets/img/works/bokiduk/logo.webp', title: ['복 주머니에', '떡 하나'],
          text: '복주머니 모양의 ‘복’ 자와 떡볶이 캐릭터를 하나로 묶은 워드마크. 둥글고 두툼한 글자로 분식의 친근한 인상을 담았습니다.',
          colors: [['Yellow', '#F5B925'], ['Red', '#D11805'], ['Deep red', '#9B1828'], ['Cream', '#FFF0DB']] },
        character: { src: 'assets/img/works/bokiduk/character.webp', name: '복이덕', en: 'bokki tteok',
          text: '떡볶이에 친근한 이미지를 더해주기 위해 떡볶이 캐릭터를 만들었으며, 캐릭터가 항상 웃고 있는 모습이 보는 사람들도 행복해질 수 있는 효과를 줍니다.',
          uses: ['로고', '패키지', '레시피 리플렛', '상세페이지', '배너'] },
        lineup: {
          title: ['세 가지 맛,', '하나의 얼굴'],
          text: '같은 레이아웃 위에 맛마다 색과 캐릭터를 달리한 떡볶이 밀키트 3종. 패키지 하단에는 인분과 구성 중량을 함께 표기했습니다.',
          items: [
            { key: 'original', tone: 'Original', name: '오리지널 떡볶이', src: 'assets/img/works/bokiduk/pkg-original.webp', photo: 'assets/img/works/bokiduk/taste-original.webp',
              copy: '아이들도 맛있게 먹을 수 있는 정도의 달달한 떡볶이!',
              spec: ['3인분 (570g)', '떡 350g', '어묵 100g', '소스 120g'],
              box: ['rice', 'fishcake', 'sauce', 'chopsticks'] },
            { key: 'spicy', tone: 'Spicy', name: '매운 떡볶이', src: 'assets/img/works/bokiduk/pkg-spicy.webp', photo: 'assets/img/works/bokiduk/taste-spicy.webp',
              copy: '매운거 잘 먹는 사람들 모여라!',
              more: '복이덕만의 특제소스로 깔끔한 맛과 감칠맛이 좋은, 맛있게 매콤한 떡볶이. 엄선된 고춧가루로 만들어 인공적인 매운맛이 아닌 맛있는 매운맛을 담았습니다.',
              spec: ['3인분 (570g)', '떡 350g', '어묵 100g', '소스 120g'],
              levels: [['Level 1', '매운거 조금 즐기는 초보맛', '소스 1/3'], ['Level 2', '마니아를 위한 중간맛', '소스 2/3'], ['Level 3', '맵찔이들은 넘보면 안되는 엄청 매운맛', '']],
              box: ['rice', 'fishcake', 'spicy', 'chopsticks'] },
            { key: 'cheese', tone: 'Snow cheese', name: '눈꽃치즈 떡볶이', src: 'assets/img/works/bokiduk/pkg-cheese.webp', photo: 'assets/img/works/bokiduk/taste-cheese.webp',
              copy: '풍부한 우유향과 쫄깃한 식감, 모짜렐라 치즈의 깊고 진한 맛!',
              more: '떡볶이 위에 솔솔 뿌리면 눈꽃처럼 사르르 내려앉는 모짜렐라 눈꽃치즈. 별도의 해동 없이, 조리된 떡볶이 위에 얹으면 바로 녹습니다.',
              spec: ['3인분 (570g)', '떡 350g', '어묵 100g', '소스 120g', '치즈 50g'],
              box: ['rice', 'fishcake', 'sauce', 'cheese', 'chopsticks'] }
          ]
        },
        inner: {
          title: ['하나하나 따로', '디자인한 구성품'],
          text: '밀키트 안에 들어가는 낱개 포장까지 모두 같은 캐릭터와 컬러로 만들었습니다. 무엇이 들었는지 포장만 보고도 알 수 있도록 내용물을 크게 보여 줍니다.',
          items: [
            { key: 'rice', src: 'assets/img/works/bokiduk/pack-rice.webp', name: '찰밀떡', label: '쫀득말랑~', text: '만들자마자 급냉해서 해동할 필요 없이 바로 조리해도 떡의 쫀득함과 말랑함이 그대로.' },
            { key: 'fishcake', src: 'assets/img/works/bokiduk/fishcake.webp', name: '어묵', label: '어육함량 90%', text: '녹이고 자를 필요 없이, 바로 조리 OK.' },
            { key: 'sauce', src: 'assets/img/works/bokiduk/sauce-original.webp', name: '떡볶이 소스', label: 'Original', text: '오리지널 · 눈꽃치즈 떡볶이에 들어가는 기본 소스.' },
            { key: 'spicy', src: 'assets/img/works/bokiduk/sauce-spicy.webp', name: '매운 소스', label: 'Spicy', text: '엄선된 고춧가루로 만든 맛있는 매운맛. 캡사이신 NO.' },
            { key: 'cheese', src: 'assets/img/works/bokiduk/cheese-powder.webp', name: '눈꽃치즈', label: 'Mozzarella', text: '빨리 녹는 치즈라 별도의 해동 없이 바로 조리.' },
            { key: 'icepack', src: 'assets/img/works/bokiduk/icepack.webp', name: 'ECO ICE PACK', label: 'Delivery', text: '100% 물로 얼린 친환경 종이 아이스팩.' },
            { key: 'chopsticks', src: 'assets/img/works/bokiduk/chopsticks.webp', name: '젓가락 띠지', label: 'Message', text: '“따뜻하고 맛있는 한끼 되세요.”', wide: true }
          ]
        },
        leaflet: { src: 'assets/img/works/bokiduk/leaflet.webp', kicker: 'POINT 3 · 조리법이 책으로!', title: '레시피 리플렛',
          text: '어려운 설명? NO! 누구나 따라할 수 있는 설명. 복이덕을 구매하시는 모든 분들께 드리는 레시피북으로, 브랜드 옐로우 바탕에 캐릭터와 조리 단계를 함께 담았습니다.' },
        detail: {
          title: ['스크롤을 따라', '맛이 전해지는 페이지'],
          text: '패키지와 같은 크림 · 레드 · 옐로우 톤으로 이어지는 판매 페이지. 제품 포인트, 맛별 소개, 남은 국물 활용 팁, 상품 구성, 안내사항까지 한 흐름으로 구성했습니다.',
          points: [
            { no: 'POINT 1', title: '쫀득 말랑 찰밀떡', text: '만들자마자 급냉해서 해동할 필요 없이 바로 조리해도 떡의 쫀득함과 말랑함이 그대로!', src: 'assets/img/works/bokiduk/pt-ricecake.webp' },
            { no: 'POINT 2', title: '어육함량 90% 어묵', text: '떡볶이 어묵인데 맛있을까? Yes! 복이덕은 어묵도 연구해서 만들었습니다. 녹이고 자를 필요 없이, 바로 조리 OK', src: 'assets/img/works/bokiduk/pt-fishcake.webp' },
            { no: 'POINT 3', title: '조리법이 책으로!', text: '어려운 설명? NO! 누구나 따라할 수 있는 설명. 복이덕을 구매하시는 모든 분들께 드리는 혜택!', src: 'assets/img/works/bokiduk/leaflet.webp' }
          ],
          tips: {
            title: '남은 국물로 다양한 변신',
            items: [['TIP 1', '라면을 넣은', '라볶이', 'assets/img/works/bokiduk/tip-ramen.webp'], ['TIP 2', '우동면을 넣은', '볶음우동', 'assets/img/works/bokiduk/tip-udon.webp'], ['TIP 3', '밥을 넣은', '볶음밥', 'assets/img/works/bokiduk/tip-rice.webp']],
            rose: { title: ['로제떡볶이', '를 만나고 싶다면?'], text: '오리지널 떡볶이를 준비하여 원래 레시피였던 물 대신 우유 or 생크림과 치즈 2-3장을 넣고 취향껏 햄과 당면을 추가하면 돼요!', src: 'assets/img/works/bokiduk/tip-rose.webp' }
          },
          pages: ['assets/img/works/bokiduk/detail-00.webp', 'assets/img/works/bokiduk/detail-01.webp', 'assets/img/works/bokiduk/detail-02.webp', 'assets/img/works/bokiduk/detail-03.webp', 'assets/img/works/bokiduk/detail-04.webp'],
          toc: [
            ['인트로', '오랜 시간, 연구했습니다.', 0, 0],
            ['POINT 1 · 2', '찰밀떡과 어육함량 90% 어묵', 1, 0],
            ['POINT 3', '조리법이 책으로!', 1, .385],
            ['리뷰', '복이덕이 사랑받는 이유', 1, .6],
            ['오리지널', '달달한 떡볶이', 1, .83],
            ['TIP', '남은 국물로 다양한 변신', 2, 0],
            ['매운맛', '맛있는 매운맛 · Level 1–3', 2, .55],
            ['눈꽃치즈', '모짜렐라 눈꽃치즈', 3, 0],
            ['상품 구성', '맛별 구성품 한눈에', 3, .45],
            ['안내사항', '보관 · 배송 · 교환/반품', 4, .41]
          ]
        }
      },
      gallery: [],
      finale: {
        src: 'assets/img/works/bokiduk/banner.webp', alt: '복이덕 로고가 들어간 배너 스탠드',
        kicker: '복이덕 · BI / BX',
        title: ['Thank you', 'for watching.'],
        line: '기획부터 시각화, 패키징, 상세페이지 제작까지 전 과정을 일관된 톤앤매너로 통합하며, 실무에서 요구되는 브랜딩 전략과 시각적 완성도 사이의 균형을 중점적으로 고려했습니다.'
      },
      links: [{ label: '상세페이지 보기 ↗', url: 'https://eomchohyeon.github.io/detailpage/' }]
    },
    {
      id: 'uiux',
      category: 'UI/UX Design',   // Projects 상단 분류 바
      kind: 'personal',   // work = 실무 프로젝트 / personal = 개인 프로젝트
      title: 'UI/UX',
      theme: 'ux',
      kicker: 'TWOSOME PLACE App Renewal',
      year: '2025',
      client: 'TWOSOME PLACE (Redesign study)',
      role: 'UI/UX Designer',
      tags: ['UX Research', 'App UI', 'Figma Prototype'],
      summary: '투썸플레이스 앱의 UX/UI 리뉴얼. 현황 분석부터 화면 설계, Figma 프로토타입까지 직접 진행했습니다.',
      lead: '투썸플레이스 모바일 앱 UX/UI Re-design. 복잡한 주문 구조와 시각적 과밀을 분석하고, 브랜드 분위기에 맞는 직관적인 화면으로 다시 설계했습니다.',
      cover: 'assets/img/works/twosome/cover.jpg',
      meta: [['Client', 'TWOSOME PLACE (Redesign study)'], ['Role', 'UI/UX Designer'], ['Date', '2025.05.09'], ['Tools', 'Figma / Photoshop / Illustrator']],
      sections: [
        { label: 'Background', body: ['투썸플레이스는 전국에 수백 개의 매장을 운영 중인 대표적인 프리미엄 디저트 카페 브랜드로, 많은 고객이 모바일 앱을 통해 주문, 멤버십 관리, 쿠폰 사용 등 다양한 서비스를 이용하고 있습니다.'] },
        { label: 'Goal', body: ['투썸플레이스 모바일 앱의 사용자 경험(UX)과 사용자 인터페이스(UI)를 개선하기 위한 리디자인 작업으로, 현재 앱이 가진 복잡한 주문 구조, 시각적 과밀, 정보 전달의 비효율성 등의 문제를 분석하고 이를 해결할 수 있는 직관적이고 세련된 디자인을 제안합니다.', '주요 목표는 사용자의 접근성과 편의성을 높이는 것이며, 브랜드 이미지에 부합하는 동시에 일관된 비주얼을 구현하는 데 중점을 두었습니다.'] },
        { label: 'Challenge', body: '메뉴 주문부터 이벤트 확인까지, 자주 쓰는 흐름이 여러 단계에 흩어져 있던 앱 경험을 단순하게 정리하는 것.' },
        { label: 'Approach', body: '분석 → 정보 구조 → 와이어프레임 → 하이파이 UI 순으로 설계하고, 브랜드의 레드 톤을 유지한 채 화면 전체를 리뉴얼했습니다. 실제로 눌러볼 수 있는 Figma 프로토타입으로 완성했습니다.' }
      ],
      // Figma 원본에서 다시 구성한 UI/UX 케이스 (assets/img/works/twosome/)
      ux: {
        analysis: {
          title: '기존 앱, 어디가 불편했을까',
          note: '홈 화면부터 마이페이지까지 주요 흐름을 직접 사용하며 문제를 정리했습니다.',
          items: [
            { t: '홈 화면', d: ['구성 요소가 많아 초기 진입 시 시각적 과부하 발생', '배너 중심 구성으로 정보 전달력이 약하고, 주문 바로가기보다 이벤트 홍보가 우선됨'] },
            { t: '메뉴 선택', d: ['메뉴 분류가 텍스트 위주이며, 비주얼 요소 부족', '필터 기능 부재로 원하는 음료 탐색이 번거로움', '음료 설명, 이미지 크기가 작아 사용자 설득력이 낮음'] },
            { t: '주문 / 결제', d: ['주문 절차가 4~5단계로 복잡함', '즐겨찾기 기능은 있으나 접근이 불편함'] },
            { t: '마이페이지', d: ['포인트, 쿠폰, 스탬프가 각각 나뉘어 정보가 분산됨', '시각적으로 무겁고 직관성이 떨어짐'] },
            { t: '디자인', d: ['브랜드 컬러와 톤은 잘 반영되어 있으나 전체 UI가 최신 트렌드(미니멀, 카드형 UI)에 비해 오래된 느낌', '감성 요소 부족 → 브랜드 분위기(고급 & 여유로운)와 미스매치'] }
          ]
        },
        review: {
          label: '앱스토어 평점', score: '2.9', count: '1.2천 개의 평가',
          quotes: [
            'UI도 깔끔하고, 무엇보다 미리 주문하는 게 편해서 잘 쓰고 있습니다. 하트 모아서 쿠폰 받는 재미가 있어요. 하지만 메뉴가 너무 많아서 헷갈려요.',
            '페이지 뒤로가기 버튼 시 페이지별 정의가 잘못되어 있고, 주문할 때 자주 찾는 카테고리가 안 나오고 다른 메뉴들이 먼저 나와요. 불편해요.'
          ],
          sumLabel: '전체적인 평가',
          sum: '홈 화면은 브랜드 이미지와 컬러를 잘 살렸지만 정보 과잉, 시각적 혼란이 있어요. 메뉴 페이지는 상세 옵션을 제공하지만 선택 단계가 많아 번거로워요. 브랜드 컬러(레드/블랙) 일관성은 있지만 폰트, 버튼, 간격 등 디테일이 부족한 것 같아요.'
        },
        persona: [
          { img: 'assets/img/works/twosome/persona-a.webp', name: '윤지혜', info: [['나이', '28세'], ['지역', '서울 강남 거주'], ['직업', '마케팅 대리']],
            quote: '빠른 출근길에 커피를 자주 테이크아웃, 점심시간이나 회의 전 커피로 리프레시해요. 모바일 앱 주문에 익숙하며, 포인트와 쿠폰 혜택을 중요시합니다.',
            scene: '아침 8시, 윤지혜 씨는 회사로 출근 중이다. 평소처럼 강남역 근처 단골 투썸 매장에서 커피를 픽업하려 한다. 시간이 촉박해 기다릴 여유가 없다.',
            steps: ['앱 실행 후 최근 주문한 매장과 메뉴가 홈 상단에 자동 추천', '"빠른 재주문" 버튼 클릭', '원클릭 결제', '알림으로 예상 픽업 시간 수신', '매장에서 대기 없이 음료 픽업'] },
          { img: 'assets/img/works/twosome/persona-b.webp', name: '정태호', info: [['나이', '22세'], ['지역', '대구 거주'], ['직업', '대학생']],
            quote: '친구들과 여러 메뉴를 동시에 주문하며 신메뉴 맛을 보는 것을 좋아하고, 좋은 메뉴를 찾고 쿠폰 적립도 하고 싶어요.',
            scene: '정태호 씨는 오후 2시 친구와 동성로에서 만나기로 했다. 카페에서 같이 공부할 예정이며, 신메뉴로 새로운 맛을 보고 쿠폰 적립도 하고 싶다.',
            steps: ['시각적으로 구성된 메뉴 페이지 탐색', '시즌 한정 음료 메뉴 클릭', '친구와 함께 마시기 좋은 메뉴 추천 보기', '매장을 선택하고 픽업 예약'] }
        ],
        flow: [
          { tab: 'WorkFlow', src: 'assets/img/works/twosome/workflow.webp', caption: 'WorkFlow — 앱 실행부터 로그인 · 회원가입 · 메인 진입까지' },
          { tab: 'SiteMap', src: 'assets/img/works/twosome/sitemap.webp', caption: 'SiteMap — 홈 · 투썸오더 · 케이크 예약 · 투썸하트 · 이벤트' }
        ],
        wire: ['메인페이지', '서브메뉴', '메뉴', '마이페이지', '상세 메뉴', '나만의 메뉴', '메뉴 옵션', '이벤트', '장바구니', '주문내역', '결제창', '기프트 카드']
          .map((t, k) => ({ src: 'assets/img/works/twosome/wf-' + String(k + 1).padStart(2, '0') + '-' + ['main', 'submenu', 'menu', 'mypage', 'detail', 'mymenu', 'option', 'event', 'cart', 'orders', 'payment', 'giftcard'][k] + '.webp', caption: t })),
        screens: [
          { tab: 'Main', ko: '메인',
            lead: '앱을 열면 가장 먼저 만나는 화면. 시즌 메뉴, 멤버십, 신메뉴를 한 화면에서 훑어볼 수 있도록 정리했습니다.',
            parts: ['시즌 한정 메뉴 영상 배너', '인기 케이크 안내 띠 배너', '인사말과 투썸하트 드롭다운', 'NEW MENU 가로 스크롤', '하단 내비 — 홈 · 투썸오더 · 하트 · 케이크 예약 · 이벤트'], before: 'assets/img/works/twosome/old-main.webp', after: 'assets/img/works/twosome/screen-main.webp',
            notes: [['메인 배너 영상', '기존 메인 배너는 이벤트 위주로 구성되어 UI 디자인의 고려가 부족했으나, 시즌 한정 메뉴 영상을 배치해 단조롭지 않으면서도 깔끔한 UI로 개선했습니다.'],
                    ['투썸하트', '기존에는 넓은 형태로 고정되어 화면을 불필요하게 차지하고 전체 UI가 복잡해 보였으나, 해당 영역을 간결하게 정리해 시각적 부담을 줄이고 콘텐츠에 집중할 수 있도록 했습니다.'],
                    ['하단 메뉴', '하단 내비의 복잡함을 줄이고자 중앙에 눈에 띄는 아이콘을 배치해, 나만의 메뉴와 최근 주문한 메뉴를 바로 보고 주문할 수 있게 했습니다.']] },
          { tab: 'Sub menu', ko: '서브메뉴',
            lead: '왼쪽에서 열리는 전체 메뉴. 회원 정보와 자주 쓰는 기능을 한 곳에 모았습니다.',
            parts: ['인사말 · 멤버십 바코드 · 등급(BLACK)', '인스타그램 · 유튜브 · X 바로가기', '주요 메뉴 — 마이페이지, 투썸하트, 이벤트, 투썸오더, 케이크예약, 매장찾기, 주문내역, 메뉴소개, 기프트카드', '고객 지원 — 공지사항, FAQ, 고객의소리, 제휴카드, 이용약관'], before: 'assets/img/works/twosome/old-submenu.webp', after: 'assets/img/works/twosome/screen-submenu.webp',
            notes: [['상단', '중요한 콘텐츠를 상단에 크게 배치해 실용성과 활용도를 높이고, 중복되는 내용은 배제해 깔끔하게 재구성했습니다.'],
                    ['아이콘', '반복되는 디자인의 아이콘은 인터페이스를 지루하게 만들 수 있어, 색에 힘을 빼 배경과 어울리는 색으로 변경했습니다.'],
                    ['배경', '복잡해 보이는 내용을 단순화하고, 배경에 색을 넣어 단조로워 보이지 않도록 조합했습니다.']] },
          { tab: 'My menu', ko: '나만의 메뉴',
            lead: '기존 앱에 없던 화면을 새로 설계했습니다. 자주 마시는 메뉴를 옵션까지 그대로 저장해 두고, 다음에는 바로 주문할 수 있습니다.',
            parts: ['안내 문구 — "하트를 눌러 저장하면 3초 안에 주문 OK!"', '최근 주문 내역 카드와 주문하기 버튼', '직접 이름 붙인 메뉴 묶음 — 달달한 커피 · 카페인 충전 · 당 충전 음료', '메뉴마다 추가한 옵션 표시 — +휘핑크림 추가, +샷 추가 등'],
            steps: ['메뉴 옵션 화면에서 하트를 눌러 저장', '하단 내비 가운데 하트 아이콘으로 진입', '최근 주문 · 저장한 메뉴에서 바로 주문'], before: '', after: 'assets/img/works/twosome/screen-mymenu.webp', badge: 'New',
            notes: [['새 기능', '기존 앱에는 직접 옵션으로 커스텀한 메뉴를 모아 볼 수 있는 기능이 없어, "나만의 메뉴"라는 새로운 기능을 추가했습니다.']] },
          { tab: 'Gift card', ko: '기프트 카드',
            lead: '선물하는 상황에 맞춰 카드를 고르는 화면. 고르는 과정이 가볍게 느껴지도록 정리했습니다.',
            parts: ['카테고리 태그 6개 — 기본 · 스페셜 · 감사 · 축하 · 사랑 · 응원', '좌우로 넘기는 카드 슬라이더', '카드 개수를 알려주는 순서바'], before: 'assets/img/works/twosome/old-giftcard.webp', after: 'assets/img/works/twosome/screen-giftcard.webp',
            notes: [['태그', '카테고리별 태그로 깔끔하게 정리해 한눈에 보기 편하고 이동이 쉽도록 리디자인했습니다.'],
                    ['순서바', '몇 가지 카드 종류가 있는지 알 수 있도록 순서바를 배치했습니다.']] },
          { tab: 'Menu option', ko: '메뉴 옵션',
            lead: '메뉴를 고르면 아래에서 올라오는 옵션 시트. 글 대신 아이콘으로 고를 수 있게 했습니다.',
            parts: ['온도 — ICED / HOT 토글', '컵 선택 — 일회용컵 · 머그컵 · 개인컵, 매장 이용 시 일회용컵 안내', '원두 — 블랙그라운드 · 아로마노트 · 디카페인', '퍼스널 옵션', '장바구니 · 주문하기 · 하트(나만의 메뉴 저장)'], before: 'assets/img/works/twosome/old-option.webp', after: 'assets/img/works/twosome/screen-option.webp',
            notes: [['메뉴 옵션', '시각적 이미지가 부족했던 기존 앱에 아이콘과 그림을 활용해 옵션을 한눈에 고를 수 있게 했습니다.']] },
          { tab: 'Order option', ko: '주문 옵션',
            lead: '주문 전에 매장을 한 번 더 확인하는 시트. 위치와 운영 시간을 보고 픽업 방법까지 한 번에 고릅니다.',
            parts: ['지도 위 매장 위치', '매장명 · 주소 · 투썸오더 운영 시간', '픽업 방법 — 매장 이용 / To-go'], before: 'assets/img/works/twosome/old-order.webp', after: 'assets/img/works/twosome/screen-order.webp',
            notes: [['주문 옵션', '메뉴 옵션과 동일한 오버레이 효과로 일관성을 유지하고, 부드러운 이미지를 강조했습니다.']] }
        ],
        mockup: { src: 'assets/img/works/twosome/final-pair.webp', alt: '리디자인한 투썸플레이스 앱 메인 화면 목업' }
      },
      gallery: [],
      finale: {
        src: 'assets/img/works/twosome/final-sand.webp', alt: '리디자인한 투썸플레이스 앱 메인 화면',
        kicker: 'A TWOSOME PLACE · UX/UI Re-design',
        title: ['Thank you', 'for watching.'],
        line: '사용자의 여정 분석과 인터페이스 개선을 통해 기존 앱의 불편함을 해소하고, 브랜드 가치에 걸맞은 직관적이고 일관된 사용자 경험을 구현했습니다.'
      },
      links: [{ label: 'Figma Prototype ↗', url: 'https://www.figma.com/proto/3nzm43Vh4CcFhbALlhXDNA/%ED%88%AC%EC%8D%B8%ED%94%8C%EB%A0%88%EC%9D%B4%EC%8A%A4?page-id=0%3A1&node-id=194-2422&viewport=5967%2C846%2C0.11&t=JY9fvZX1aUpyRYQ3-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=194%3A2422' }]
    },
    /* FORM LABS — 나만의 실험실. type: 'lab' 이면 표지/상세가 실험실 레이아웃으로 표시됩니다.
       labs[].url 이 비어 있으면 'IN PREPARATION' 상태로 표시됩니다. */
    {
      id: 'form-labs',
      category: 'Vibe Coding Web',   // Projects 상단 분류 바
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
