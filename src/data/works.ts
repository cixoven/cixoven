
export type Work = {
  slug: string;
  number: string;
  title: string;
  category: string;
  year: string;
  status: string;
  image: string;
  description: string;
  concept: string;
  tools: string[];
  role: string;
  duration: string;
};

export const works: Work[] = [
  {
    slug: "the-last-signal",
    number: "01",
    title: "The Last Signal",
    category: "SHORT FILM",
    year: "2026",
    status: "FICTIONAL DEMO",

    image: "/images/the-last-signal.png",

    description:
      "A final message travels through the silence of a world that no longer exists.",
    concept:
      "인류가 사라진 지 오래된 미래. 한때 지구의 마지막 통신 기지였던 장소에서 정체불명의 신호가 포착된다. 아무도 응답하지 않을 것이라는 사실을 알면서도, 한 사람은 마지막 메시지를 전송하기 시작한다.",
    tools: ["AI IMAGE", "AI VIDEO", "SOUND DESIGN"],
    role: "CONCEPT / STORY / DIRECTION",
    duration: "UNDER 10 MIN",
  },
  {
    slug: "after-the-silence",
    number: "02",
    title: "After the Silence",
    category: "VISUAL EXPERIMENT",
    year: "2026",
    status: "FICTIONAL DEMO",

    image:
      "https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=1200&q=85",

    description:
      "An imaginary city suspended between memory and disappearance.",
    concept:
      "사람이 사라진 도시에는 무엇이 남을까? 네온사인과 텅 빈 거리, 꺼지지 않은 불빛을 통해 기억과 부재라는 주제를 시각적으로 실험하는 가상의 영상 프로젝트.",
    tools: ["AI IMAGE", "DIGITAL COMPOSITING"],
    role: "VISUAL CONCEPT / ART DIRECTION",
    duration: "VISUAL SERIES",
  },
  {
    slug: "nocturne",
    number: "03",
    title: "Nocturne",
    category: "MUSIC",
    year: "2026",
    status: "FICTIONAL DEMO",

    image:
      "https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=1800&q=85",

    description:
      "A fictional musical identity built around the atmosphere of midnight.",
    concept:
      "자정 이후의 고요함과 도시의 외로움을 음악으로 표현하는 가상의 뮤직 프로젝트. 가상의 아티스트와 앨범 비주얼을 함께 구상한다.",
    tools: ["AI MUSIC", "AI IMAGE", "ART DIRECTION"],
    role: "MUSIC CONCEPT / VISUAL DIRECTION",
    duration: "MUSIC PROJECT",
  },
];
