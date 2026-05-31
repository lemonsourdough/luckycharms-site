// ═══════════════════════════════════════════════════════════════
// SEED DATA — 김규린 필모그래피 자동 입력
// 어드민에 처음 로그인했을 때 한 번만 자동 입력됩니다.
// 이미 데이터가 있으면 아무 일도 일어나지 않습니다.
// ═══════════════════════════════════════════════════════════════

window.LUCKYCHARMS_SEED_DATA = {
  projects: [
    // 01. K-Musical on Broadway
    {
      title: "Musical <DOSAN>",
      category: "K-Musical on Broadway",
      year: "2025",
      image: "https://images.unsplash.com/photo-1503095396549-807759245b35?auto=format&fit=crop&w=1200&q=80",
      tags: "Broadway, Showcase, Musical, NYC, Executive Producer",
      summary: "한국 창작 뮤지컬 <도산>의 브로드웨이 쇼케이스 무대. K-Musical on Broadway 시리즈의 2025년 챕터로, 한국 창작 콘텐츠의 세계화를 이어가는 프로젝트.",
    },
    {
      title: "Musical <BLUEBLIND> (심청전)",
      category: "K-Musical on Broadway",
      year: "2024",
      image: "https://hakwowricnzsunwmnusq.supabase.co/storage/v1/object/public/images/Screenshot%202026-05-31%20at%2010.50.56.png",
      tags: "Broadway, AEA Showcase, Musical, Sheen Center, NYC",
      summary: "심청전을 모티프로 한 창작 뮤지컬. 미국 Broadway AEA Showcase Code로 Sheen Center에서 공연되었으며, 한국 정서를 영어 무대 언어로 옮긴 사례.",
    },
    {
      title: "King and the Clown (왕의 남자)",
      category: "K-Musical on Broadway",
      year: "2024",
      image: "https://hakwowricnzsunwmnusq.supabase.co/storage/v1/object/public/images/Screenshot%202026-05-31%20at%2010.51.34.png",
      tags: "Off-Broadway, Workshop, Musical, NYC",
      summary: "한국 영화 <왕의 남자>를 원작으로 한 뮤지컬 워크숍. 뉴욕 Off-Broadway 무대에서 진행된 창작 뮤지컬 개발 프로젝트.",
    },
    {
      title: "Musical <Sunfish> & <Water and Fire>",
      category: "K-Musical on Broadway",
      year: "2024",
      image: "https://images.unsplash.com/photo-1518604666860-9ed391f76460?auto=format&fit=crop&w=1200&q=80",
      tags: "Public Theater, Joe's Pub, Musical, NYC",
      summary: "뉴욕 Public Theater의 Joe's Pub에서 선보인 한국 창작 뮤지컬 더블 빌. <Sunfish>와 <Water and Fire>를 한 무대에서 소개.",
    },
    {
      title: "Musical <A Story No One Knows>",
      category: "K-Musical on Broadway",
      year: "2025",
      image: "https://images.unsplash.com/photo-1503095396549-807759245b35?auto=format&fit=crop&w=1200&q=80",
      tags: "Musical, Development, Broadway Pipeline",
      summary: "K-Musical on Broadway 시리즈의 차기 라인업으로 개발 중인 창작 뮤지컬 프로젝트.",
    },

    // 02. Project DOSAN
    {
      title: "국립무용단 <미인> 해외 진출 프로젝트",
      category: "Project DOSAN",
      year: "2026",
      image: "https://images.unsplash.com/photo-1518834107812-67b0b7c58434?auto=format&fit=crop&w=1200&q=80",
      tags: "국립무용단, 무용, 해외진출, 협력 프로듀서",
      summary: "국립무용단의 대표 레퍼토리 <미인>의 해외 진출을 위한 협력 프로듀싱. 2026–2027 시즌 글로벌 투어 개발.",
    },
    {
      title: "Dear, Dosan (청춘, 도산에게 말을 걸다)",
      category: "Project DOSAN",
      year: "2025",
      image: "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=1200&q=80",
      tags: "다큐멘터리, 국가보훈부, 도산 안창호, 감독",
      summary: "국가보훈부 지원 다큐멘터리. 청년 세대가 도산 안창호의 철학과 대화하는 형식으로 구성되었으며, 감독·총괄 프로듀서로 참여.",
    },
    {
      title: "Symphony Orchestra DOSAN",
      category: "Project DOSAN",
      year: "2025",
      image: "https://img1.daumcdn.net/thumb/R1280x0.fjpg/?fname=http://t1.daumcdn.net/brunch/service/user/hslU/image/Pk5bHwzmsbETkdqEhbZhsrUSrQs.jpg",
      tags: "Walt Disney Concert Hall, LA, 오케스트라, 광복 80주년",
      summary: "LA Walt Disney Concert Hall에서 열린 광복 80주년 기념 오케스트라 갈라. 도산 안창호의 정신을 현대 클래식으로 재해석.",
    },
    {
      title: "Musical DOSAN Gala Concert",
      category: "Project DOSAN",
      year: "2025",
      image: "https://img1.daumcdn.net/thumb/R1280x0.fjpg/?fname=http://t1.daumcdn.net/brunch/service/user/hslU/image/Pk5bHwzmsbETkdqEhbZhsrUSrQs.jpg",
      tags: "Walt Disney Concert Hall, LA, Musical, Gala, 8000 audience",
      summary: "LA Walt Disney Concert Hall에서 열린 뮤지컬 <도산> 갈라 콘서트. 누적 관객 8,000명 동원, 한국 창작 뮤지컬의 미국 시장 확장 사례.",
    },
    {
      title: "오페라 <도산>",
      category: "Project DOSAN",
      year: "2025",
      image: "https://images.unsplash.com/photo-1580711508444-08eea61686e6?auto=format&fit=crop&w=1200&q=80",
      tags: "예술의전당, 오페라, 광복 80주년, 협력기획, 전석 매진",
      summary: "광복 80주년 기념 창작 오페라. 예술의전당 오페라페스티벌 초청작으로 전석 매진을 기록하며 평단의 호평을 받음.",
    },
    {
      title: "Musical DOSAN (Season 4)",
      category: "Project DOSAN",
      year: "2024",
      image: "https://hakwowricnzsunwmnusq.supabase.co/storage/v1/object/public/images/Screenshot%202026-05-31%20at%2010.49.57.png",
      tags: "LA, Wilshire Ebell Theatre, Musical, 도산",
      summary: "LA 현지에서 제작·공연된 창작 뮤지컬 <도산>의 시즌 4. 2024년 11월부터 2025년 7월까지 이어진 LA 기반 시리즈.",
    },

    // 03. Concerts
    {
      title: "듀에토 콘서트 <RE_START>",
      category: "Concerts",
      year: "2024",
      image: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1200&q=80",
      tags: "극장온, 서울, 듀에토, Concert, Producer",
      summary: "서울 극장온에서 열린 듀에토 콘서트. 클래식과 크로스오버 무대를 결합한 프로그래밍.",
    },
    {
      title: "K-Indie Music Night",
      category: "Concerts",
      year: "2022",
      image: "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=1200&q=80",
      tags: "Lincoln Center, NYC, K-Indie, Concert, Producer",
      summary: "뉴욕 링컨센터 담로쉬 파크에서 열린 K-인디 뮤직 나잇. 잔나비, 안녕바다 등 한국 인디 아티스트를 뉴욕 관객에게 소개.",
    },
    {
      title: "Allegiance",
      category: "Concerts",
      year: "2023",
      image: "https://images.unsplash.com/photo-1525362081669-2b476bb628c3?auto=format&fit=crop&w=1200&q=80",
      tags: "54 Below Theatre, Manhattan, NYC, Director, Cabaret",
      summary: "맨해튼 54 Below Theatre에서 진행된 카바레 공연 시리즈. 디렉터로 참여한 뉴욕 다운타운 무대 프로젝트.",
    },
    {
      title: "Autumn in New York",
      category: "Concerts",
      year: "2023",
      image: "https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?auto=format&fit=crop&w=1200&q=80",
      tags: "Boris and Horton, Brooklyn, NYC, Concert, Producer",
      summary: "브루클린 Boris and Horton에서 진행된 가을 시즌 콘서트. 친밀한 공간을 활용한 사운드 큐레이션.",
    },
    {
      title: "Mid-Summer Jazz Night",
      category: "Concerts",
      year: "2023",
      image: "https://images.unsplash.com/photo-1415201364774-f6f0bb35f28f?auto=format&fit=crop&w=1200&q=80",
      tags: "Chogyesa, Manhattan, NYC, Jazz, Producer",
      summary: "맨해튼 조계사에서 열린 한여름 재즈 콘서트. 임유섭, 신주원, 최주은, 김동하 등이 참여.",
    },
    {
      title: "Jazz Night in Brooklyn",
      category: "Concerts",
      year: "2022",
      image: "https://images.unsplash.com/photo-1485579149621-3123dd979885?auto=format&fit=crop&w=1200&q=80",
      tags: "Brooklyn, NYC, Jazz, Producer",
      summary: "브루클린 기반 재즈 콘서트 시리즈. 뉴욕 음악 신을 무대 위로 끌어올린 큐레이션 프로젝트.",
    },
    {
      title: "오보에 리사이틀",
      category: "Concerts",
      year: "2022",
      image: "https://images.unsplash.com/photo-1465847899084-d164df4dedc6?auto=format&fit=crop&w=1200&q=80",
      tags: "Classical, Recital, Producer, 오보에",
      summary: "클래식 오보에 솔로 리사이틀. 챔버 음악 프로그래밍의 일환으로 기획.",
    },

    // 04. Exhibitions
    {
      title: "Focus Art Fair, New York",
      category: "Exhibitions",
      year: "2024",
      image: "https://images.unsplash.com/photo-1577720580479-7d839d829c73?auto=format&fit=crop&w=1200&q=80",
      tags: "Chelsea Pier, NYC, Art Fair, 총괄디렉터, 12000명",
      summary: "뉴욕 첼시 피어에서 열린 지속가능한 아트페어. 누적 12,000명의 관객을 동원하며 총괄디렉터로 참여.",
    },
    {
      title: "HL Project, Saatchi Gallery",
      category: "Exhibitions",
      year: "2023",
      image: "https://images.unsplash.com/photo-1577083552431-6e5fd01988ec?auto=format&fit=crop&w=1200&q=80",
      tags: "Saatchi Gallery, London, Exhibition, 총괄디렉터",
      summary: "런던 사치 갤러리에서 열린 HL 프로젝트. 한국 작가의 영국 진출을 총괄 디렉팅한 전시.",
    },
    {
      title: "Jean Solo Exhibition",
      category: "Exhibitions",
      year: "2023",
      image: "https://images.unsplash.com/photo-1531913764164-f85c52e6e654?auto=format&fit=crop&w=1200&q=80",
      tags: "Ambassador East, Manhattan, NYC, Solo Exhibition, Director",
      summary: "맨해튼 Ambassador East에서 열린 작가 Jean의 솔로 전시. 디렉터로 공간 연출과 큐레이션을 담당.",
    },
    {
      title: "47.613N 122.295W",
      category: "Exhibitions",
      year: "2023",
      image: "https://images.unsplash.com/photo-1554907984-15263bfd63bd?auto=format&fit=crop&w=1200&q=80",
      tags: "Sodam Art Gallery, Manhattan, NYC, Exhibition, Director",
      summary: "맨해튼 Sodam Art Gallery에서 진행된 좌표 기반 컨셉의 전시. 디렉터로 큐레이팅에 참여.",
    },
    {
      title: "Observation _01",
      category: "Exhibitions",
      year: "2023",
      image: "https://images.unsplash.com/photo-1545987796-200677ee1011?auto=format&fit=crop&w=1200&q=80",
      tags: "Sodam Art Gallery, Manhattan, NYC, Exhibition, Director",
      summary: "Sodam Art Gallery에서 진행된 전시 <Observation _01>. 관찰이라는 주제로 한국·미국 작가를 큐레이션.",
    },

    // 05. Film & Drama
    {
      title: "HBO Series <Seven>",
      category: "Film & Drama",
      year: "2025",
      image: "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=1200&q=80",
      tags: "HBO, Drama Series, Development, 기획",
      summary: "HBO 오리지널 드라마 시리즈 <Seven>의 기획 단계 참여. 글로벌 OTT를 향한 한국 콘텐츠 개발 프로젝트.",
    },
    {
      title: "<지상의 밤>",
      category: "Film & Drama",
      year: "2025",
      image: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?auto=format&fit=crop&w=1200&q=80",
      tags: "전주국제영화제, 전주랩, 영화, 크랭크인",
      summary: "전주국제영화제 전주랩 수상작 <지상의 밤>의 크랭크인. 신진 영화 창작자의 데뷔 장편 프로젝트.",
    },

    // 06. Other Works
    {
      title: "Charity Bazzar",
      category: "Other Works",
      year: "2023",
      image: "https://images.unsplash.com/photo-1530023367847-a683933f4172?auto=format&fit=crop&w=1200&q=80",
      tags: "Brooklyn, NYC, Charity, Director",
      summary: "브루클린 255 Makibbin #201에서 열린 자선 바자. 디렉터로 행사 연출과 진행을 총괄.",
    },
    {
      title: "Nice Gatsby",
      category: "Other Works",
      year: "2023",
      image: "https://images.unsplash.com/photo-1530023367847-a683933f4172?auto=format&fit=crop&w=1200&q=80",
      tags: "Brooklyn, NYC, Themed Event, Director",
      summary: "브루클린 255 Makibbin #201에서 진행된 위대한 개츠비 콘셉트 이벤트. 공간 연출과 프로그램 디렉팅.",
    },
    {
      title: "Musical <From>",
      category: "Other Works",
      year: "2022",
      image: "https://images.unsplash.com/photo-1503095396549-807759245b35?auto=format&fit=crop&w=1200&q=80",
      tags: "Porthouse Theater, Ohio, Musical",
      summary: "오하이오 켄트 Porthouse Theater에서 공연된 뮤지컬 <From>. 미국 지역 극장 시스템과의 협업 사례.",
    },
    {
      title: "Jin So Harmony Unleashed Gala",
      category: "Other Works",
      year: "2023",
      image: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=1200&q=80",
      tags: "Art Center, College Point, NYC, Gala, Producer",
      summary: "뉴욕 College Point Art Center에서 열린 갈라 콘서트 <Jin So Harmony Unleashed>. 프로듀서로 참여.",
    },
    {
      title: "BTS 정국 Promotion",
      category: "Other Works",
      year: "2023",
      image: "https://images.unsplash.com/photo-1534270804882-6b5048b1c1fc?auto=format&fit=crop&w=1200&q=80",
      tags: "Times Square, Manhattan, NYC, 현지코디네이터, BTS",
      summary: "맨해튼 타임스퀘어에서 진행된 BTS 정국 프로모션 캠페인. 뉴욕 현지 코디네이터로 참여.",
    },
    {
      title: "Advertisement Direction & Set Design",
      category: "Other Works",
      year: "2018",
      image: "https://images.unsplash.com/photo-1486693128850-a77436e7ba3c?auto=format&fit=crop&w=1200&q=80",
      tags: "Advertisement, Set Design, Archive, 2012-2018",
      summary: "2012년부터 2018년까지의 광고·화보 세트 디자인 및 디렉팅 작업. 다수 브랜드와 협업한 초기 아카이브.",
    },
  ],

  posts: [
    {
      title: "Why we started Lucky Charms",
      date: "2025-10-01",
      tag: "Journal",
      image: "https://images.unsplash.com/photo-1514306191717-452ec28c7814?auto=format&fit=crop&w=1200&q=80",
      excerpt: "예술로 사람을 잇고, 세상에 행운을 건넵니다. 럭키참스가 시작된 이유와, 앞으로 만들어갈 작업들에 대한 첫 노트.",
    },
    {
      title: "Project DOSAN: From Seoul to Walt Disney Concert Hall",
      date: "2025-08-15",
      tag: "Behind",
      image: "https://images.unsplash.com/photo-1465847899084-d164df4dedc6?auto=format&fit=crop&w=1200&q=80",
      excerpt: "광복 80주년, LA Walt Disney Concert Hall 무대 위에서 도산 안창호의 정신을 다시 호명한 8,000명의 밤.",
    },
    {
      title: "K-Musical on Broadway, the next chapter",
      date: "2025-06-20",
      tag: "Process",
      image: "https://images.unsplash.com/photo-1503095396549-807759245b35?auto=format&fit=crop&w=1200&q=80",
      excerpt: "한국 창작 뮤지컬이 브로드웨이 무대에 서기까지 — 2013년부터 이어진 시리즈가 만들어낸 시간과 사람들.",
    },
  ],

  partners: [
    {
      name: "Sodam Art Production",
      category: "Production Studio",
      url: "",
      description: "뉴욕을 기반으로 활동하는 글로벌 문화콘텐츠 스튜디오. 한국 예술 콘텐츠의 해외 로컬라이징 파트너.",
    },
    {
      name: "Seasun Theatre Artist Group",
      category: "Performing Arts",
      url: "",
      description: "LA를 중심으로 활동하는 공연예술 창작 단체. 연극·뮤지컬·창작음악극을 기획·제작.",
    },
    {
      name: "Joseph K Studio",
      category: "Music Production",
      url: "",
      description: "음악감독 Joseph K가 이끄는 음악 제작 및 사운드 디자인 스튜디오.",
    },
    {
      name: "Callboard",
      category: "Platform",
      url: "",
      description: "예술인과 제작자를 잇는 문화예술 필수 플랫폼. 2026년 출시 예정.",
    },
  ],
};

// 자동 시드 함수 — 어드민이 로그인했을 때 한 번만 실행
window.LUCKYCHARMS_SEED_PROJECTS = async function (supabaseClient) {
  if (!supabaseClient) return;

  // ─── projects ───
  try {
    const { data: existing } = await supabaseClient.from("projects").select("id").limit(1);
    if (!existing || existing.length === 0) {
      const rows = window.LUCKYCHARMS_SEED_DATA.projects.map((p, idx) => ({
        id: "seed-project-" + String(idx + 1).padStart(2, "0"),
        ...p,
        tags: typeof p.tags === "string" ? p.tags.split(",").map((t) => t.trim()) : p.tags,
      }));
      const { error } = await supabaseClient.from("projects").insert(rows);
      if (error) console.warn("[seed] projects 시드 실패:", error.message);
      else console.log("[seed] projects " + rows.length + "개 시드 완료");
    }
  } catch (e) {
    console.warn("[seed] projects error", e);
  }

  // ─── posts ───
  try {
    const { data: existing } = await supabaseClient.from("posts").select("id").limit(1);
    if (!existing || existing.length === 0) {
      const rows = window.LUCKYCHARMS_SEED_DATA.posts.map((p, idx) => ({
        id: "seed-post-" + String(idx + 1).padStart(2, "0"),
        ...p,
      }));
      const { error } = await supabaseClient.from("posts").insert(rows);
      if (error) console.warn("[seed] posts 시드 실패:", error.message);
      else console.log("[seed] posts " + rows.length + "개 시드 완료");
    }
  } catch (e) {
    console.warn("[seed] posts error", e);
  }

  // ─── partners ───
  try {
    const { data: existing } = await supabaseClient.from("partners").select("id").limit(1);
    if (!existing || existing.length === 0) {
      const rows = window.LUCKYCHARMS_SEED_DATA.partners.map((p, idx) => ({
        id: "seed-partner-" + String(idx + 1).padStart(2, "0"),
        ...p,
      }));
      const { error } = await supabaseClient.from("partners").insert(rows);
      if (error) console.warn("[seed] partners 시드 실패:", error.message);
      else console.log("[seed] partners " + rows.length + "개 시드 완료");
    }
  } catch (e) {
    console.warn("[seed] partners error", e);
  }
};
