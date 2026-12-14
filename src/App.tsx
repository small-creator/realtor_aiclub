import { useState, useEffect } from 'react'
import { trackCourseClick, trackPageView } from './analytics'
import { 
  Stack, 
  HStack, 
  VStack, 
  Button, 
  Card, 
  TextInput, 
  TextArea, 
  Switch 
} from '@astryxdesign/core'
import { 
  Sparkles, 
  FileText, 
  MessageSquare, 
  TrendingUp, 
  Layers, 
  Users, 
  ShieldCheck, 
  ArrowRight,
  Code,
  Smartphone,
  MapPin,
  Clock,
  Compass,
  ArrowUpRight,
  Database,
  Search,
  CheckCircle,
  Play,
  HelpCircle,
  FileCode,
  Gift,
  Laptop,
  AlertCircle,
  XCircle,
  CheckCircle2,
  GraduationCap,
  Rocket,
  Zap,
  Download,
  RefreshCw,
  Send,
  Terminal,
  Bot,
  Wrench,
  BookOpen,
  Info,
  Bell,
  Share2,
  Check
} from 'lucide-react'

type CategoryType = 'all' | 'doc' | 'scout' | 'ad' | 'copy' | 'report' | 'crm' | 'alert'

interface ProgramItem {
  id: string
  name: string
  category: CategoryType
  developer: string
  description: string
  impact: string
  features: string[]
}

export default function App() {
  useEffect(() => {
    const handleRouteChange = () => {
      trackPageView(window.location.pathname + window.location.search)
    }
    window.addEventListener('popstate', handleRouteChange)
    return () => window.removeEventListener('popstate', handleRouteChange)
  }, [])

  const [activeTab, setActiveTab] = useState<'blog' | 'sms' | 'briefing'>('blog')
  const [isGenerating, setIsGenerating] = useState(false)
  const [generatedResult, setGeneratedResult] = useState('')
  const [showNotification, setShowNotification] = useState(false)
  const [filterCategory, setFilterCategory] = useState<CategoryType>('all')
  const [selectedProgram, setSelectedProgram] = useState<ProgramItem | null>(null)
  
  const [leadForm, setLeadForm] = useState({
    name: '',
    phone: '',
    region: '',
    track: 'cohort2'
  })
  const [isFormSubmitted, setIsFormSubmitted] = useState(false)

  const [blogInputs, setBlogInputs] = useState({
    address: '서울시 마포구 아현동 래미안푸르지오',
    type: '아파트 (매매)',
    price: '18억 5,000만 원',
    features: '아현역 도보 3분 초역세권, 로얄층 판상형 남향, 최근 올수리 완료'
  })

  const [smsInputs, setSmsInputs] = useState({
    clientName: '이소민 사장님',
    listingName: '아현래미안 34평형 매매',
    agentName: '공덕베스트 박대표',
    tone: '정중하고 신뢰감 높은 전문적 어조'
  })

  const [briefingInput, setBriefingInput] = useState(
    '공덕역 도보 5분 32평형 남향 아파트. 2018년 준공. 소유주 직접 거주로 상태 매우 깨끗. 최근 실거래 15억선. 주차공간 넉넉하나 학원가가 약간 떨어져 있음.'
  )

  const [isCopied, setIsCopied] = useState(false)

  const [vibePromptType, setVibePromptType] = useState<string>('crawl')
  const [vibeCodeOutput, setVibeCodeOutput] = useState<string>('')
  const [vibeConsoleOutput, setVibeConsoleOutput] = useState<string>('')
  const [vibeStep, setVibeStep] = useState<number>(0)

  const runVibeSimulation = (type: string) => {
    setVibePromptType(type)
    setIsGenerating(true)
    setVibeStep(1)
    setVibeConsoleOutput('SYS: Vibe Engine 초기화 중...\n')
    setVibeCodeOutput('')

    const codeTemplates: Record<string, { code: string; logs: string[] }> = {
      crawl: {
        code: `import httpx\nimport pandas as pd\n\ndef collect_naver_land(complex_no):\n    url = f"https://m.land.naver.com/complex/getComplexArticleList"\n    headers = {\n        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",\n        "Referer": "https://m.land.naver.com/"\n    }\n    params = {\n        "complexNo": complex_no,\n        "tradeTypeFormNo": "A1",\n        "order": "prc"\n    }\n    \n    print(f"[Engine] 단지번호 {complex_no} 수집 시작...")\n    res = httpx.get(url, headers=headers, params=params)\n    data = res.json()\n    \n    articles = data['result']['list']\n    df = pd.DataFrame(articles)\n    df.to_excel("naver_listings.xlsx", index=False)\n    print(f"[Engine] 수집 완료! 엑셀 파일 저장 완료.")`,
        logs: [
          'SYS: cURL 복사 분석 완료.',
          'SYS: complexNo 변수 인식 완료.',
          'SYS: httpx 및 pandas 패키지 모듈 적재.',
          'RUN: python collect_naver_land("107511")',
          '[Engine] 단지번호 107511 수집 시작...',
          '[Engine] 수집 완료! 엑셀 파일 저장 완료.',
          'SUCCESS: naver_listings.xlsx 생성 성공!'
        ]
      },
      adauto: {
        code: `from selenium import webdriver\nfrom selenium.webdriver.common.by import By\nimport schedule, time\n\nclass ListingAutoUploader:\n    def __init__(self, platform):\n        self.driver = webdriver.Chrome()\n        self.platform = platform\n        \n    def login(self, user, pw):\n        self.driver.get(f"https://{self.platform}.com/login")\n        self.driver.find_element(By.ID, "username").send_keys(user)\n        self.driver.find_element(By.ID, "password").send_keys(pw)\n        self.driver.find_element(By.CSS_SELECTOR, ".login-btn").click()\n        \n    def upload_listing(self, listing_data):\n        for field, value in listing_data.items():\n            el = self.driver.find_element(By.NAME, field)\n            el.clear()\n            el.send_keys(value)\n        self.driver.find_element(By.CSS_SELECTOR, ".submit").click()\n        print(f"[AdAuto] {listing_data['title']} 등록 완료!")`,
        logs: [
          'SYS: Selenium WebDriver 초기화 완료.',
          'SYS: 이실장넷 / 부동산뱅크 로그인 모듈 연동.',
          'SYS: 매물 DB 엑셀 시트 파싱 완료 (12건).',
          'RUN: python ad_auto_uploader.py',
          '[AdAuto] 이실장넷 자동 로그인 성공.',
          '[AdAuto] 래미안푸르지오 32평 매매 → 등록 완료!',
          '[AdAuto] 래미안푸르지오 34평 전세 → 등록 완료!',
          '[AdAuto] 12건 광고 예약 등록 전체 완료.',
          'SUCCESS: 매물 광고 자동 등록 완료!'
        ]
      },
      agent: {
        code: `class RealtorAgentTeam:\n    def __init__(self, listing_id):\n        self.listing_id = listing_id\n        \n    def run_flow(self):\n        info = ScoutAgent.fetch_data(self.listing_id)\n        seo_data = SearchAgent.find_details(info['address'])\n        article = WriterAgent.compose(info, seo_data)\n        img = ImageAgent.generate(info['title'])\n        RpaPoster.upload(article, img)\n        print("[AgentTeam] 오케스트레이션 전체 파이프라인 완료!")`,
        logs: [
          'SYS: Orchestrator Engine 구동.',
          'SYS: 5개 서브 에이전트 채널 동기화 완료.',
          'RUN: python run_agent_team("24067")',
          '[AgentTeam] 정보수집봇 -> 매물 DB 연동 성공',
          '[AgentTeam] 검색봇 -> 네이버 지하철 도보거리 대조 완료',
          '[AgentTeam] 썸네일제작봇 -> Canva 레이아웃 합성 완료',
          '[AgentTeam] 브라우저등록봇 -> 블로그 글작성 완료',
          'SUCCESS: 100% 자동 포스팅 성공!'
        ]
      },
      compile: {
        code: `import os\nimport subprocess\n\ndef build_windows_exe():\n    print("[Build] PyInstaller 패키징 모듈 로드 완료.")\n    cmd = "pyinstaller --onefile --noconsole --name=RealtorHelper main.py"\n    res = subprocess.run(cmd, shell=True, capture_output=True)\n    if res.returncode == 0:\n        print("[Build] dist/RealtorHelper.exe 생성 완료!")\n    else:\n        print("[Build] 빌드 오류 발생. 에러 스택 디버깅 중...")`,
        logs: [
          'SYS: PyInstaller 빌드 모듈 장착.',
          'SYS: 윈도우 실행 모듈 의존성 검토 완료.',
          'RUN: python build_helper.py',
          '[Build] PyInstaller 패키징 모듈 로드 완료.',
          '[Build] dist/RealtorHelper.exe 생성 완료!',
          'SUCCESS: 윈도우 독립 프로그램 변환 완료! (경로: ./dist/RealtorHelper.exe)'
        ]
      }
    }

    const selected = codeTemplates[type] || codeTemplates.crawl
    
    let logIndex = 0
    const logInterval = setInterval(() => {
      if (logIndex < selected.logs.length) {
        setVibeConsoleOutput(prev => prev + `> ${selected.logs[logIndex]}\n`)
        logIndex++
      } else {
        clearInterval(logInterval)
        setVibeStep(2)
        let codeText = ''
        let codeIndex = 0
        const codeInterval = setInterval(() => {
          if (codeIndex < selected.code.length) {
            codeText += selected.code[codeIndex]
            setVibeCodeOutput(codeText)
            codeIndex += 2
          } else {
            clearInterval(codeInterval)
            setVibeCodeOutput(selected.code)
            setIsGenerating(false)
            setVibeStep(3)
          }
        }, 3)
      }
    }, 400)
  }

  const [searchTerm, setSearchTerm] = useState('')
  const [showAllPrograms, setShowAllPrograms] = useState(false)
  const [showCurriculumModal, setShowCurriculumModal] = useState(false)
  const [showQuizModal, setShowQuizModal] = useState(false)
  const [quizStep, setQuizStep] = useState(0)
  const [quizAnswers, setQuizAnswers] = useState<string[]>([])
  const [quizResult, setQuizResult] = useState<string>('')

  const quizQuestions = [
    {
      q: "1. 바이브코딩을 활용해서 직접 만드신 프로그램이 있으신가요?",
      a: ["예", "아니오"]
    },
    {
      q: "2. API를 이용해서 네이버부동산 데이터를 수집해 보신적이 있나요?",
      a: ["예", "아니오"]
    },
    {
      q: "3. 다른 사람의 프로그램을 공유받아 커스텀하게 변경해서 빌드하실 수 있나요?",
      a: ["예", "아니오"]
    }
  ]

  const handleQuizAnswer = (answerIdx: number) => {
    const newAnswers = [...quizAnswers, quizQuestions[quizStep].a[answerIdx]]
    setQuizAnswers(newAnswers)
    
    if (quizStep < quizQuestions.length - 1) {
      setQuizStep(quizStep + 1)
    } else {
      const isFastTrack = newAnswers.every(ans => ans === "예")
      const resultText = isFastTrack ? 'fasttrack' : 'cohort2'
      setQuizResult(resultText)
      setQuizStep(quizStep + 1)
      setLeadForm(prev => ({ ...prev, track: resultText }))
    }
  }

  const resetQuiz = () => {
    setQuizStep(0)
    setQuizAnswers([])
    setQuizResult('')
  }

  const programs: ProgramItem[] = [
    {
      id: 'doc-1',
      name: '공적장부 5종 자동 발급기',
      category: 'doc',
      developer: '1기 정예크루 마포골드 대표',
      description: '인터넷등기소와 정부24 통합 자동화를 통해, 주소 입력 한 번으로 매물의 건축물대장, 토지대장 등 필수 공적 서류 5종을 한 번에 자동 발급하고 정리합니다.',
      impact: '서류 발급 및 정리 시간 15분 → 30초 단축',
      features: ['정부24 연동', '인터넷등기소 연동', 'PDF 자동 저장']
    },
    {
      id: 'scout-1',
      name: '공실클럽 매물 수집기',
      category: 'scout',
      developer: '1기 정예크루 신촌제일 대표',
      description: '공실클럽 사이트의 실시간 매물 정보를 자동으로 수집하여 중복 매물을 걸러내고 지정된 양식의 엑셀 파일로 바로 변환해 줍니다.',
      impact: '수동 매물 수집 시간 95% 단축',
      features: ['실시간 크롤링', '중복 필터링', '엑셀 자동 가공']
    },
    {
      id: 'ad-1',
      name: '네이버 부동산 광고순위 모니터링',
      category: 'ad',
      developer: '1기 정예크루 목동원 대표',
      description: '등록한 네이버 부동산 광고 매물들의 현재 노출 순위를 실시간으로 모니터링하고 순위 변동 시 실시간으로 기록해 줍니다.',
      impact: '광고 효율 분석 및 최적화 노출 지원',
      features: ['실시간 순위 확인', '변동 내역 알림', '경쟁 매물 비교']
    },
    {
      id: 'crm-1',
      name: '만기알리미 앱스스크립트',
      category: 'crm',
      developer: '1기 정예크루 여의도퍼스트 대표',
      description: '구글 스프레드시트와 앱스스크립트를 결합해 관리 중인 임대차 계약 만기일이 다가올 때 자동으로 계약자와 소유주에게 리마인드 알림을 발송합니다.',
      impact: '만기 관리 누락율 0% 및 재계약 성사율 제고',
      features: ['자동 날짜 계산', '알림톡 발송 트리거', '고객 데이터 동기화']
    },
    {
      id: 'ad-2',
      name: '매경이실장 매물 광고 자동화',
      category: 'ad',
      developer: '1기 정예크루 강남자이 대표',
      description: '매경이실장 어드민에 로그인하여 다량의 매물 광고 정보를 자동으로 입력하고 순식간에 일괄 등록을 완료하는 RPA 프로그램입니다.',
      impact: '단순 매물 업로드 시간 하루 2시간 → 5분',
      features: ['다중 로그인', '양식 폼 자동 매핑', '일괄 전송']
    },
    {
      id: 'copy-1',
      name: '부동산 매물 카피라이터 (클로드 프로젝트)',
      category: 'copy',
      developer: '1기 정예크루 판교탑 대표',
      description: '기본 매물 조건 입력 시 공인중개사법상 광고법 위반 소지가 있는 단어들을 사전 필터링하고 블로그용 핵심 카피라이팅을 3초 만에 생성합니다.',
      impact: '과태료 리스크 원천 차단 및 카피 작성 1분 완성',
      features: ['중개사법 금지어 검출', '블로그 최적화 톤앤매너', '자동 키워드 추출']
    },
    {
      id: 'ad-3',
      name: '부동산뱅크 매물 광고 자동화',
      category: 'ad',
      developer: '1기 정예크루 일산스마트 대표',
      description: '부동산뱅크 웹사이트 양식에 맞춰 다수의 매물 광고 건을 백그라운드 브라우저에서 차례대로 대량 자동 포스팅해 줍니다.',
      impact: '단순 입력 업무 효율성 90% 극대화',
      features: ['셀레늄 백그라운드 구동', '중복 등록 체크', '자동 실패 재시도']
    },
    {
      id: 'ad-4',
      name: '부동산 블로그 자동 포스팅',
      category: 'ad',
      developer: '1기 정예크루 분당푸르지오 대표',
      description: '신규 확보된 매물 정보를 불러와 어울리는 썸네일과 설명 텍스트를 조합하여 매일 예약된 시간에 네이버 블로그에 자동으로 발행합니다.',
      impact: '블로그 1일 1포스팅 피로도 완전 해소',
      features: ['예약 발행 스케줄러', '자동 포맷 적용', '네이버 글쓰기 API 연동']
    },
    {
      id: 'copy-2',
      name: '부동산 세무 어시스턴트 (클로드 프로젝트)',
      category: 'copy',
      developer: '1기 정예크루 동탄중앙 대표',
      description: '양도세, 취득세, 종부세 등 복잡한 세법 질문을 고객이 던졌을 때 최신 세법 기준의 친절한 설명 가이드와 답변 문구를 자동 도출해 줍니다.',
      impact: '상담 신뢰도 확보 및 세법 질문 실시간 대응',
      features: ['세금 계산', '상담용 세법 리포트', '고객 카톡 전송용 요약']
    },
    {
      id: 'scout-2',
      name: '아파트 실거래가 조회 분석기',
      category: 'scout',
      developer: '1기 정예크루 해운대뷰 대표',
      description: '국토교통부 실거래가 정보를 실시간 수집하여 해당 단지의 동향 분석, 직전 분기 대비 매매/전세 증감률을 차트화해 시각 보고서로 제작합니다.',
      impact: '수집 분석 시간 1시간 → 원클릭 10초 완성',
      features: ['국토부 API 다이렉트 쿼리', '동향 분석 그래프 시각화', 'PDF 리포트 추출']
    },
    {
      id: 'ad-5',
      name: '이실장 신규 광고 등록 프로그램',
      category: 'ad',
      developer: '1기 정예크루 광교자이 대표',
      description: '이실장 포털에 여러 매물 건의 기본 정보와 사진을 일괄 드래그앤드롭하여 자동으로 광고 등록 완료 스택에 올려주는 RPA 툴입니다.',
      impact: '여러 건의 광고 게시 작업 소요 시간 85% 감축',
      features: ['이미지 일괄 업로드', '자동 데이터 파싱', '상태 모니터링']
    },
    {
      id: 'ad-6',
      name: '직방 매물 관리기',
      category: 'ad',
      developer: '1기 정예크루 송파힐스 대표',
      description: '현재 직방에 광고 중인 매물의 현황을 스캔하고 계약 만료되거나 취소된 거래 완료 매물을 동기화하여 허위 광고 경고를 예방합니다.',
      impact: '벌점 리스크 제거 및 플랫폼 광고 관리 자동화',
      features: ['직방 API 대조', '자동 비활성화 토글', '매물 유효성 주기적 스캔']
    },
    {
      id: 'doc-2',
      name: '특약 복사기',
      category: 'doc',
      developer: '1기 정예크루 위례포레 대표',
      description: '임대차 계약, 전세자금 대출 보증, 근저당 설정 등 상황별로 법적 안전성이 검증된 100여 개의 필수 특약 문구를 빠르고 편리하게 선택하여 복사해 갑니다.',
      impact: '계약서 작성 시 법적 분쟁 리스크 최소화 및 시간 절약',
      features: ['상황별 카테고리 분류', '원클릭 클립보드 복사', '특약 커스텀 키워드 치환']
    },
    {
      id: 'scout-3',
      name: '네이버 부동산 매물필터 수집기',
      category: 'scout',
      developer: '1기 정예크루 세종센트럴 대표',
      description: '원하는 아파트 단지와 조건(융자금 없음, 남향, 특정 동)을 필터링해 기준에 부합하는 매물이 네이버 부동산에 뜨는 즉시 긁어모아 줍니다.',
      impact: '일일 매물 서칭 및 확인 전화 피로도 90% 경감',
      features: ['조건 필터 튜닝', '동작 크론 모니터링', '엑셀 결과 추출']
    },
    {
      id: 'alert-1',
      name: '네이버 부동산 아파트 신규매물 알림이',
      category: 'alert',
      developer: '1기 정예크루 위례포레 대표',
      description: '설정한 타겟 아파트 단지에 새로운 매매나 전세 매물이 신규 등록되는 즉시 텔레그램 메신저 알림으로 실시간 알림을 보내 선점을 돕습니다.',
      impact: '실시간 모니터링 공수 0%화 및 선점 속도 극대화',
      features: ['실시간 주기 감시', '텔레그램 봇 푸시', '가격 변동 추이 연동']
    },
    {
      id: 'scout-4',
      name: '당근 부동산 매물 수집기',
      category: 'scout',
      developer: '1기 정예크루 평촌원 대표',
      description: '당근마켓 내 지역 카테고리에 등록되는 직거래 부동산 매물이나 매도/임차 매물을 구하는 유저의 게시글을 자동으로 수집해 정리해 줍니다.',
      impact: '당근 플랫폼 내 신규 매물 및 고객 발굴 채널 개척',
      features: ['당근 피드 스캔', '키워드 알림 필터', 'DB 일괄 가공']
    },
    {
      id: 'crm-2',
      name: '보유세 계산기 프로그램',
      category: 'crm',
      developer: '1기 정예크루 반포스타 대표',
      description: '고객의 다주택 보유 현황 및 공시가 정보를 대입해 종합부동산세, 재산세 등 예상 보유세를 간이 계산하고 상담 결과 PDF를 발행해 주는 툴입니다.',
      impact: '상담용 보유세 시뮬레이션 원클릭 생성',
      features: ['다주택 중과 세율 계산', '세목별 자동 계산', '고객 설명 보고서 출력']
    },
    {
      id: 'ad-7',
      name: '블로그 포스팅 자동생성기',
      category: 'ad',
      developer: '1기 정예크루 청라웰스 대표',
      description: '매물의 면적, 방수, 입지 요약 정보만 던져주면 검색 노출에 최적화된 양질의 부동산 블로그 포스팅 원고를 AI가 완전 자동으로 빌딩해 줍니다.',
      impact: '원고 기획 및 대리 작성 비용 100% 절감',
      features: ['부동산 전문 글쓰기 엔진', '네이버 SEO 최적 구조 적용', '자동 이미지 추천 태그']
    },
    {
      id: 'copy-3',
      name: '블로그 썸네일 생성기 프로그램',
      category: 'copy',
      developer: '1기 정예크루 동탄중앙 대표',
      description: '매물 특징(초역세권, 로얄층 등)과 가격 정보를 대입하면 미리 지정된 세련된 디자인 템플릿에 맞추어 블로그용 메인 썸네일 이미지를 5초 만에 제작합니다.',
      impact: '썸네일 디자인 제작 도구 활용 공수 완전 생략',
      features: ['간편 텍스트 대치', '배경 색상 자동 매칭', '고해상도 이미지 다운로드']
    },
    {
      id: 'alert-2',
      name: '서이추 자동화 프로그램',
      category: 'alert',
      developer: '1기 정예크루 성동베스트 대표',
      description: '부동산 타겟 실수요 고객들이 주로 방문하는 타겟 블로그의 이웃들을 찾아 자동으로 서로이웃 신청 및 친해지기 인사말을 보내 이웃을 증대합니다.',
      impact: '하루 50명 수동 신청 대비 피로도 90% 이상 감축',
      features: ['안전한 대기 간격 스케줄링', '자동 이웃 멘트 다변화', '성공 이력 로깅']
    },
    {
      id: 'alert-3',
      name: '쓰레드 스하리 자동화 프로그램',
      category: 'alert',
      developer: '1기 정예크루 대전하나 대표',
      description: '최신 SNS 플랫폼인 메타 Threads(쓰레드)에 일일 부동산 뉴스 요약 및 매물 카드 정보를 크론 스케줄에 따라 자동으로 퍼블리싱하고 반응을 관리합니다.',
      impact: 'MZ세대 타겟 신규 채널 브랜딩 자동화',
      features: ['자동 스레드 작성', '계정 반응 자동 필터', '실시간 소통 이력 리포팅']
    },
    {
      id: 'crm-3',
      name: '안심전세 확인 프로그램',
      category: 'crm',
      developer: '1기 정예크루 청라웰스 대표',
      description: '임차 희망 주택의 전세 가격이 보증보험(HUG) 가입 조건에 완벽히 부합하는지 공시가율, 선순위 근저당 비율을 정밀 분석해 합격 여부를 판독합니다.',
      impact: '보증보험 가입 불허로 인한 계약 파기 리스크 완전 제거',
      features: ['HUG 최신 규정 산식 내장', '안심 전세 여부 원클릭 판정', '브리핑용 결과표 출력']
    },
    {
      id: 'alert-4',
      name: '인스타그램 좋아요 자동화 프로그램',
      category: 'alert',
      developer: '1기 정예크루 대전하나 대표',
      description: '설정한 타겟 지역 및 부동산 관심사 태그를 가진 사용자들의 최신 포스트에 자동으로 좋아요와 간단한 리액션을 남겨 계정 유입을 극대화합니다.',
      impact: '인스타그램 팔로워 증대 및 매물 홍보 노출 효과 배가',
      features: ['타겟 태그 검색', '좋아요 오토 트리거', '어뷰징 차단 지연 시스템']
    },
    {
      id: 'doc-3',
      name: '중개대상물 확인설명서 자동 작성기',
      category: 'doc',
      developer: '1기 정예크루 마포골드 대표',
      description: '건축물대장 정보와 등기부 정보를 파싱 연동하여 한 번에 법정 중개대상물 확인설명서 폼의 기본 기재 의무 사항을 70% 이상 자동 기재 작성합니다.',
      impact: '수동 대조 기재 오류로 인한 공제사고 예방 및 작성 효율 4배 향상',
      features: ['대장 데이터 자동 매칭', '필수 표기 항목 유효성 체크', '통합 출력 지원']
    }
  ]

  const handleLeadSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsFormSubmitted(true)
  }

  const simulateAiTyping = (text: string) => {
    setIsGenerating(true)
    setGeneratedResult('')
    let currentText = ''
    let charIndex = 0
    const intervalTime = text.length > 300 ? 4 : 8
    
    const interval = setInterval(() => {
      if (charIndex < text.length) {
        currentText += text[charIndex]
        setGeneratedResult(currentText)
        charIndex++
      } else {
        clearInterval(interval)
        setIsGenerating(false)
      }
    }, intervalTime)
  }

  const generateBlog = () => {
    const response = `[네이버 블로그 포스팅 초안 생성 완료]

제목: [마포 아현동 매매] 아현역 초역세권! 올수리 완료된 명품 아파트 매물 브리핑

안녕하세요! 마포 부동산 가이드입니다. 
오늘은 실거주 목적이나 장기 투자로 가장 선호도가 높은 아현동 프리미엄 아파트 매매 물건을 정밀 분석해 드립니다. 

■ 매물 요약 정보
- 소재지: 서울시 마포구 아현동 래미안푸르지오
- 거래 형태: 아파트 매매
- 매매 가격: 18억 5,000만 원
- 매물 특징: 아현역 도보 3분 초역세권, 로얄층 판상형 남향, 최근 올수리 완료

■ 교통 및 입지 환경 분석
이 매물의 가장 큰 장점은 입지입니다. 아현역 도보 3분 거리에 위치한 진정한 초역세권 단지입니다. 여의도, 광화문, 시청 등 강북의 주요 핵심 업무지구로의 20분 내 통근이 보장되는 직주근접의 결정체라고 할 수 있습니다. 

■ 내부 리모델링 상태
로얄층 판상형 남향 구조로, 하루 종일 우수한 일조권과 막힘 없는 맞춤형 조망을 즐기실 수 있습니다. 특히 최근 집주인분께서 친환경 최고급 자재를 사용하여 전반적인 올수리를 완료해 신축 아파트와 비교해도 손색이 없는 최상급의 컨디션을 보여주고 있어 구매 후 수리비 지출 우려가 전혀 없습니다.

현지 부동산 시장의 급격한 실거래 회복 흐름과 본 단지의 입지 조건 대비 매력적인 평당 단가로 책정되어 빠른 소진이 우려됩니다. 
상세한 내부 관람이나 추가적인 세무적 검토가 필요하신 고객님께서는 하단의 연락처로 문의해 주시기 바랍니다.

공덕베스트 부동산 대표 올림
상담문의: 010-XXXX-XXXX`
    
    simulateAiTyping(response)
  }

  const generateSms = () => {
    const response = `[안내 문자 메시지 작성 완료]

안녕하세요, ${smsInputs.clientName}.
${smsInputs.agentName}입니다.

소중한 문의 감사드립니다. 어제 물어보셨던 [${smsInputs.listingName}]과 관련하여 최신 매물 상세 내역과 브리핑 일정을 전달해 드립니다.

해당 매물은 아현역 인근에서 가장 귀한 남향 로얄층 판상형 구조로, 최근 내부 올수리를 진행하여 거실과 주방 마감이 신축처럼 매우 훌륭합니다.

현재 집주인분과 협의하여 이번 주 목요일과 토요일 오후에 편안하게 세대를 관람하실 수 있는 방문 시간을 잡아두었습니다. 
바쁘시겠지만 매물 특성상 대기 수요가 많으므로 아래 링크나 회신 문자로 방문 가능한 시간을 미리 골라 알려주시면 조율해 두겠습니다.

바쁘신 일정에 시간 낭비 없도록 정확한 물건 분석 리포트도 현장에 준비해 두겠습니다. 편하게 연락해 주세요. 감사합니다.

- ${smsInputs.agentName} 배상`
    
    simulateAiTyping(response)
  }

  const generateBriefing = () => {
    const response = `[AI 매물 분석 및 고객 대면 브리핑 가이드]

■ 1. 매물 핵심 분석 (Unique Selling Point)
- 교통성: 공덕역 펜타역세권 도보 5분
- 구조성: 전통적인 남향 판상형 배치로 채광과 통풍 극대화
- 보존 상태: 실소유주 거주로 마감재 보존율 상위 5% 미만 깨끗한 컨디션 유지

■ 2. 고객 소구 핵심 셀링 포인트
"이 단지는 인근 30평대 단지 중에서 실소유주 거주율이 가장 높은 단지 중 하나입니다. 그만큼 단지 조경과 주민 편의시설 관리가 매우 잘 되어 있죠. 특히 2018년도식 준신축이라 감가상각이 덜하면서도 신축의 프리미엄을 온전히 누리실 수 있습니다."

■ 3. 고객 우려 요인 (학원가 부재) 돌파 방안
- 고객 질문: "아이들 보낼 만한 학원가가 주변에 마땅치 않아 보이는데요?"
- 중개사 대책 답변: "네, 맞습니다. 단지 바로 옆에 대형 학원가가 밀집되어 있지는 않습니다. 하지만 이 때문에 아파트 단지 바로 정문 앞에 대흥역, 신촌 방면 대형 학원가 셔틀버스가 안전하게 정차하는 전용 승하차 존이 마련되어 있습니다. 오히려 아이들이 유해업소 없는 조용한 단지 내에서 안전하게 셔틀로 통학할 수 있어 선배 부모님들의 안심 통학 선호도가 매우 높습니다."

■ 4. 대면 계약 클로징 대본 (Sales Script)
"사장님, 시세 15억 대에서 집주인이 직접 살며 발코니 누수나 결로 하자 관리까지 직접 신경 쓴 매물은 1년에 몇 개 안 나옵니다. 지금 세입자 만기로 수리비가 들 매물과 비교하면 이 집은 입주하시면서 최소 3천만 원 이상 버시는 겁니다. 이번 주 방문 때 결정하시는 걸 권해드립니다."`
    
    simulateAiTyping(response)
  }

  const [videoReady, setVideoReady] = useState(false)
  const [heroEntered, setHeroEntered] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setHeroEntered(true), 120)
    return () => clearTimeout(t)
  }, [])

  const heroPrimaryVideoUrl = 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261022_042705_33276241-8c58-4a03-b4e8-765d6c616afd.mp4'
  const heroOverlayVideoUrl = 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260818_072341_50851634-bbc3-4c33-9acc-7647d4db44aa.mp4'

  const handleCopy = () => {
    navigator.clipboard.writeText(generatedResult)
    setIsCopied(true)
    setShowNotification(true)
    setTimeout(() => {
      setIsCopied(false)
      setShowNotification(false)
    }, 2000)
  }

  const filteredPrograms = programs.filter(prog => {
    const matchesCategory = filterCategory === 'all' || prog.category === filterCategory
    const matchesSearch = prog.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          prog.description.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesCategory && matchesSearch
  })

  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '0px',
      threshold: 0.1
    }
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed')
          observer.unobserve(entry.target)
        }
      })
    }, observerOptions)

    const revealElements = document.querySelectorAll(
      '.reveal, .reveal-left, .reveal-right, .reveal-mask, .reveal-scale, .reveal-blur'
    )
    revealElements.forEach(el => observer.observe(el))

    return () => {
      observer.disconnect()
    }
  }, [filteredPrograms.length, vibePromptType, quizStep, showAllPrograms])

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let maxScroll = 0
    const measure = () => {
      maxScroll = document.documentElement.scrollHeight - window.innerHeight
    }

    const onScroll = () => {
      const y = window.scrollY
      const progress = maxScroll > 0 ? Math.min(y / maxScroll, 1) : 0
      document.documentElement.style.setProperty('--scroll-progress', String(progress))
      document.querySelector('.header')?.classList.toggle('scrolled', y > 60)
    }

    const onResize = () => {
      measure()
      onScroll()
    }

    const onMove = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null
      const card = target?.closest?.('.spotlight') as HTMLElement | null
      if (!card) return
      const rect = card.getBoundingClientRect()
      card.style.setProperty('--mx', `${e.clientX - rect.left}px`)
      card.style.setProperty('--my', `${e.clientY - rect.top}px`)
    }

    measure()
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onResize)
    document.addEventListener('mousemove', onMove, { passive: true })

    const ro = new ResizeObserver(onResize)
    ro.observe(document.body)

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResize)
      document.removeEventListener('mousemove', onMove)
      ro.disconnect()
    }
  }, [])

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProgram(null)
        setShowCurriculumModal(false)
        setShowQuizModal(false)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  return (
    <div className="page-shell">
      <a href="#main-content" className="visually-hidden">본문으로 건너뛰기</a>
      <div className="scroll-progress" aria-hidden="true" />
      <header className="impressive-header-wrap">
        <div className="impressive-navbar liquid-glass">
          <a href="#hero" className="impressive-logo">
            <span className="logo-icon">
              <Sparkles className="w-4 h-4" aria-hidden="true" />
            </span>
            <span>중개사 AI 클럽</span>
          </a>
          <nav className="impressive-nav-links" aria-label="주요 메뉴">
            <a href="#quick-guide" className="impressive-nav-link">한눈에 보기</a>
            <a href="#vault" className="impressive-nav-link">비밀창고</a>
            <a href="#how-to-join" className="impressive-nav-link">합류 방법</a>
            <a href="#faq" className="impressive-nav-link">자주 묻는 질문</a>
            <a href="/news" className="impressive-nav-link">실무 가이드</a>
          </nav>
          <a href="#join" className="cta-button">
            크루 합류하기
          </a>
        </div>
      </header>

      <main id="main-content" className="flex-grow">
        <section id="hero" className="impressive-hero-section">
          <div className="hero-video-layer" aria-hidden="true">
            <video
              src={heroPrimaryVideoUrl}
              className={`hero-video ${videoReady ? 'is-ready' : ''}`}
              style={{ filter: 'saturate(0.45) contrast(1.15) brightness(0.55)' }}
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              onLoadedData={() => setVideoReady(true)}
            />
            <video
              src={heroOverlayVideoUrl}
              className={`hero-video-overlay ${videoReady ? 'is-ready' : ''}`}
              style={{ opacity: videoReady ? 0.72 : 0 }}
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
            />
            <div className="hero-video-scrim" />
          </div>

          <div className="impressive-hero-inner">
            <div className="impressive-hero-spacer" aria-hidden="true" />

            <div className="impressive-center-stack">
              <h1 className="impressive-heading">
                <span className={`impressive-heading-line ${heroEntered ? 'is-in' : ''}`} style={{ transitionDelay: '120ms' }}>
                  AI를 활용하는
                </span>
                <span className={`impressive-heading-line ${heroEntered ? 'is-in' : ''}`} style={{ transitionDelay: '240ms' }}>
                  상위 1% 중개사들의
                </span>
                <span className={`impressive-heading-line impressive-heading-line--accent ${heroEntered ? 'is-in' : ''}`} style={{ transitionDelay: '360ms' }}>
                  중개업 자동화 비밀기지
                </span>
              </h1>

              <p className={`impressive-subheading ${heroEntered ? 'is-in' : ''}`}>
                코딩 없이 AI로 내 업무 프로그램을 만드는 법을 배우고, 현업 중개사들이 만든 수십 종의 실무 프로그램(계속 추가 중)도 무제한 받아 씁니다.
              </p>

              <div className={`impressive-actions ${heroEntered ? 'is-in' : ''}`}>
                <a href="#join" className="cta-button cta-button--lg">
                  <span>정규과정 · 멤버 합류하기</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <a href="#vault" className="impressive-btn-glass liquid-glass">
                  <span>비밀창고 둘러보기</span>
                </a>
              </div>
            </div>

            <div className={`impressive-bottom-tag-wrap ${heroEntered ? 'is-in' : ''}`}>
              <div className="impressive-bottom-tag liquid-glass">
                <span><strong>40종+</strong> 계속 늘어나는 실무 프로그램</span>
                <span className="impressive-tag-dot" aria-hidden="true">·</span>
                <span><strong>블로그 · 매물 · 고객관리</strong> 전부 포함</span>
                <span className="impressive-tag-dot" aria-hidden="true">·</span>
                <span><strong>코딩 0%</strong> 채팅으로 제작</span>
              </div>
            </div>
          </div>
        </section>

        <section id="quick-guide" className="section-band--well">
          <div className="container">
            <div className="split-header">
              <h2 className="section-title">처음 오셨나요? 10초 만에 핵심만 정리해 드립니다</h2>
              <p className="section-desc">
                <strong>“이미 만들어진 프로그램을 받아 쓰는 곳인가요, 아니면 만드는 법을 배우는 곳인가요?”</strong><br />
                정답은 <strong>둘 다입니다.</strong> 초보자도 아래 3단계 순서로 바로 시작하실 수 있습니다.
              </p>
            </div>

            <div className="quick-steps-grid">
              <div className="quick-step-card">
                <span className="quick-step-badge">STEP 1 · 배우기 (42강 VOD)</span>
                <h3 className="master-title">채팅으로 프로그램 만드는 법을 배웁니다</h3>
                <p className="master-desc">
                  코딩을 배우지 않습니다. <strong>총 7개 섹션 · 42강 VOD(150일 수강)</strong>를 따라 AI에게 채팅으로 업무를 지시해 <strong>매물 수집·광고 업데이트·블로그·매물장</strong>을 직접 만드는 원리를 익힙니다.
                </p>
              </div>

              <div className="quick-step-card">
                <span className="quick-step-badge">STEP 2 · 바로 쓰기</span>
                <h3 className="master-title">내 프로그램 1개 공유 후 비밀창고를 씁니다</h3>
                <p className="master-desc">
                  강의를 따라 만든 <strong>내 프로그램 1개를 클럽에 공유(기한 제한 없음)</strong>해 정예 크루가 되면, 동료 중개사들이 검증한 <strong>40종 이상의 완성 프로그램</strong>(블로그·매물관리·고객관리·공적장부 · 계속 추가 중)을 소스코드까지 무제한 다운로드합니다.
                </p>
              </div>

              <div className="quick-step-card">
                <span className="quick-step-badge">STEP 3 · 고쳐 쓰기</span>
                <h3 className="master-title">내 사무실 방식에 맞게 고쳐 평생 씁니다</h3>
                <p className="master-desc">
                  매달 유료 구독료를 내지 않습니다. 강의에서 배운 원리로 비밀창고 프로그램들을 우리 동네 단지명과 사무실 양식에 맞게 자유롭게 수정·조합하고, 막히는 부분은 전용 커뮤니티에서 함께 해결합니다.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="why" className="section-band">
          <div className="container">
            <div className="split-header">
              <h2 className="section-title">왜 많은 중개사님들이 AI 앞에서 막막해할까요?</h2>
              <p className="section-desc">
                유튜브와 뉴스에서 매일 AI 이야기가 쏟아지지만, 정작 내 중개사무소의 블로그 포스팅·매물관리·고객관리·광고 업무에 당장 써먹을 수 있는 도구를 찾기는 어렵습니다.
              </p>
            </div>

            <div className="editorial-rows">
              <div className="editorial-row">
                <h3 className="pain-title">01. 끝없는 단순 반복 업무</h3>
                <p className="pain-desc">
                  매일 네이버 부동산 광고 확인, 블로그 글쓰기, 고객 일정 안내, 공적장부 발급에 시간을 다 써서 정작 중요한 손님 상담과 현장 임장 시간이 부족합니다.
                </p>
              </div>

              <div className="editorial-row">
                <h3 className="pain-title">02. AI는 써보고 싶은데 어디서부터 시작할지 모름</h3>
                <p className="pain-desc">
                  챗GPT에 질문 몇 번 해보는 것 외에, 실제로 내 컴퓨터에서 클릭 한 번으로 업무를 끝내 주는 자동화 도구를 어떻게 세팅해야 할지 막막합니다.
                </p>
              </div>

              <div className="editorial-row">
                <h3 className="pain-title">03. 듣고 나면 남는 게 없는 이론 위주 강의</h3>
                <p className="pain-desc">
                  비싼 강의를 들어도 내 사무실에서 당장 돌릴 프로그램이 하나도 남지 않습니다. 중개사 AI 클럽은 수강 후 <strong>내 도구와 비밀창고 실무 프로그램들</strong>이 바로 손에 남습니다.
                </p>
              </div>
            </div>

            <div className="compare-well">
              <table className="compare-table">
                <thead>
                  <tr>
                    <th>중개 실무 항목</th>
                    <th>기존 수작업 방식</th>
                    <th>중개사 AI 클럽 도입 후</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>매물 수집 및 시세 정리</strong></td>
                    <td>매일 1시간 이상 직접 검색하고 엑셀에 수동 입력</td>
                    <td><strong className="compare-win">30초 완성</strong> (원하는 단지 매물 자동 수집·엑셀 정리)</td>
                  </tr>
                  <tr>
                    <td><strong>네이버 블로그 포스팅</strong></td>
                    <td>매물 정리, 글 작성, 썸네일 이미지 제작에 최소 1시간</td>
                    <td><strong className="compare-win">5분 완성</strong> (매물 정보만 넣으면 원고·썸네일·등록 자동화)</td>
                  </tr>
                  <tr>
                    <td><strong>고객관리 · 매물관리</strong></td>
                    <td>수첩·엑셀에 흩어져 외근 중 확인 불가, 일정 문자 누락</td>
                    <td><strong className="compare-win">구독료 0원 자동화</strong> (모바일 매물장 · 통화녹음 고객 DB · 알림톡 자동발송)</td>
                  </tr>
                  <tr>
                    <td><strong>공적장부 · 광고 관리</strong></td>
                    <td>정부24·등기소 개별 발급 및 광고 순위 일일이 확인</td>
                    <td><strong className="compare-win">원클릭 자동화</strong> (공적장부 5종 자동 발급 · 광고 순위 및 재등록 자동화)</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section id="vault" className="section-band">
          <div className="container flex-col gap-8">
            <div className="vault-head-row">
              <div>
                <h2 className="section-title">이미 만들어져 있는 실무 프로그램 (비밀창고)</h2>
                <p className="section-desc" style={{ marginTop: '12px' }}>
                  네이버 부동산뿐만 아니라 <strong>블로그 자동 포스팅, 고객관리(CRM), 매물관리, 공적서류 발급</strong>까지 현재 <strong>40종 이상의 실무 자동화 프로그램이 등록되어 있으며 계속 늘어나고 있습니다.</strong> 정규 VOD를 따라 만든 프로그램 1개를 공유(기한 제한 없음)하거나 프리패스 트랙으로 정예 크루가 되면 비밀창고 전체를 소스코드까지 무제한 다운로드해 내 업무에 맞게 고쳐 쓸 수 있습니다.
                </p>
                <p className="vault-count-note">
                  현재 40종+ 운영 중 (지속 업데이트) · 아래는 카테고리별 대표 프로그램 미리보기입니다
                </p>
              </div>

              <div className="category-bar">
                {(
                  [
                    { id: 'all', label: '전체 보기', icon: Layers },
                    { id: 'doc', label: '공적 서류', icon: FileCode },
                    { id: 'scout', label: '매물 수집', icon: Search },
                    { id: 'ad', label: '매물 광고', icon: Send },
                    { id: 'copy', label: '상담·콘텐츠', icon: MessageSquare },
                    { id: 'report', label: '보고서·뉴스레터', icon: FileText },
                    { id: 'crm', label: 'CRM·고객관리', icon: Users },
                    { id: 'alert', label: '영업·알림', icon: Clock }
                  ] as { id: CategoryType; label: string; icon: React.ElementType }[]
                ).map(cat => {
                  const IconComp = cat.icon
                  return (
                    <button
                      key={cat.id}
                      onClick={() => {
                        setFilterCategory(cat.id)
                        setShowAllPrograms(false)
                      }}
                      className={`category-button ${filterCategory === cat.id ? 'active' : ''}`}
                    >
                      <IconComp className="w-3.5 h-3.5" aria-hidden="true" />
                      {cat.label}
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="vault-grid">
              {filteredPrograms.slice(0, showAllPrograms ? undefined : 9).map((prog) => (
                <div
                  key={prog.id}
                  role="button"
                  tabIndex={0}
                  onClick={() => setSelectedProgram(prog)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault()
                      setSelectedProgram(prog)
                    }
                  }}
                  className="vault-card spotlight"
                >
                  <div className="flex-row justify-between items-center">
                    <span className="vault-tag">
                      {
                        prog.category === 'doc' ? <><FileCode className="w-3 h-3" aria-hidden="true" /> 공적 서류</> :
                        prog.category === 'scout' ? <><Search className="w-3 h-3" aria-hidden="true" /> 매물 수집</> :
                        prog.category === 'ad' ? <><Send className="w-3 h-3" aria-hidden="true" /> 매물 광고</> :
                        prog.category === 'copy' ? <><MessageSquare className="w-3 h-3" aria-hidden="true" /> 상담·카피</> :
                        prog.category === 'report' ? <><FileText className="w-3 h-3" aria-hidden="true" /> 보고서</> :
                        prog.category === 'crm' ? <><Users className="w-3 h-3" aria-hidden="true" /> CRM</> :
                        <><Clock className="w-3 h-3" aria-hidden="true" /> 영업·알림</>
                      }
                    </span>
                    <span className="vault-dev">{prog.developer.split(' ').pop()}</span>
                  </div>
                  <h3 className="vault-title">
                    <span>{prog.name}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 dusk-muted flex-shrink-0" aria-hidden="true" />
                  </h3>
                  <p className="vault-desc">
                    {prog.description}
                  </p>
                  <div className="vault-card-footer">
                    <span className="vault-impact">
                      <CheckCircle className="w-3.5 h-3.5" aria-hidden="true" />
                      {prog.impact}
                    </span>
                    <span className="vault-more">자세히 보기</span>
                  </div>
                </div>
              ))}
              {filteredPrograms.length === 0 && (
                <div className="vault-empty">
                  검색어에 매칭되는 자동화 도구가 없습니다. 다른 키워드로 검색해 보세요!
                </div>
              )}
            </div>

            {filteredPrograms.length > 9 && (
              <div className="vault-more-wrap">
                <button
                  onClick={() => setShowAllPrograms(!showAllPrograms)}
                  className="secondary-button"
                >
                  {showAllPrograms ? '접기' : `더보기 (${filteredPrograms.length - 9}개 더보기)`}
                </button>
              </div>
            )}
          </div>
        </section>

        <section id="how-to-join" className="section-band--elevated">
          <div className="container">
            <div className="split-header">
              <h2 className="section-title">중개사 AI 클럽 합류 방법 (2가지 중 선택)</h2>
              <p className="section-desc">
                <strong>AI·코딩이 처음이신 분은 1번 '정규 교육 과정'</strong>으로 시작하시면 됩니다. 이미 직접 만든 자동화 도구가 있는 분은 2번 '프리패스 트랙'으로도 합류하실 수 있습니다.
              </p>
            </div>

            <div className="track-grid">
              <div className="track-panel-primary">
                <div className="flex-col gap-3">
                  <span className="quick-step-badge">초보자 추천</span>
                  <h3 className="master-title">1. 정규 VOD 올인원 (7개 섹션 · 42강)</h3>
                  <p className="master-desc">
                    코딩을 전혀 몰라도 괜찮습니다. <strong>총 42강 VOD(4시간 34분 · 150일 수강)</strong>와 실습 프롬프트로 내 업무 도구를 직접 만들고, 중개사 AI 클럽 크루로 합류합니다. 만든 프로그램 1개를 공유(기한 제한 없음)하면 정예 크루로 등업되어 <strong>비밀창고 전체 프로그램(계속 추가 중)</strong>을 소스코드까지 무제한 이용합니다.
                  </p>
                </div>
                <button
                  onClick={() => setShowCurriculumModal(true)}
                  className="cta-button cta-button--block"
                >
                  <span>전체 7개 섹션 · 42강 커리큘럼 보기</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              <div className="track-panel-secondary">
                <div className="flex-col gap-3">
                  <span className="quick-step-badge quick-step-badge--muted">직접 만든 도구가 있는 분</span>
                  <h3 className="master-title">2. 프리패스 트랙 (도구 1개 공유)</h3>
                  <p className="master-desc">
                    이미 직접 만들어 현업에서 쓰고 있는 본인만의 자동화 프로그램 1개 이상을 공유해 주시면, 별도 강의 수강 없이 즉시 정예 크루로 합류해 <strong>비밀창고 전체 프로그램(계속 추가 중)</strong>을 함께 이용하실 수 있습니다.
                  </p>
                </div>
                <button
                  onClick={() => setShowQuizModal(true)}
                  className="secondary-button cta-button--block"
                >
                  <span>프리패스 가능 여부 확인하기</span>
                  <Search className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="compare-table-container">
              <table className="compare-table">
                <thead>
                  <tr>
                    <th>항목</th>
                    <th>1. 정규 VOD 올인원 (초보자 추천)</th>
                    <th>2. 프리패스 트랙</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>추천 대상</strong></td>
                    <td>AI·코딩이 처음이지만 내 사무실 업무를 자동화하고 싶은 공인중개사</td>
                    <td>이미 직접 만들어 실무에 사용 중인 자동화 프로그램이 있는 중개사</td>
                  </tr>
                  <tr>
                    <td><strong>구성 및 조건</strong></td>
                    <td>7개 섹션 · 42강 VOD(150일 수강) + 실습 프롬프트 · 내 프로그램 1개 공유 시 정예 크루 등업</td>
                    <td>공유 가능한 본인 제작 자동화 프로그램 1개 기여</td>
                  </tr>
                  <tr>
                    <td><strong>받는 혜택</strong></td>
                    <td>42강 VOD + 크루 합류 + <strong>정예 크루 등업 시 비밀창고 전체 소스코드 무제한 이용</strong></td>
                    <td>강의 수강 없이 <strong>정예 크루 즉시 합류 및 비밀창고 전체 무제한 이용</strong></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section id="vibe-playground" className="section-band">
          <div className="container flex-col gap-8">
            <div className="split-header">
              <h2 className="section-title">채팅으로 시켜 프로그램 만들기 미리 체험하기</h2>
              <p className="section-desc">
                코딩을 직접 치는 게 아닙니다. 아래처럼 <strong>채팅으로 원하는 업무를 적어 보내면 AI가 실행 프로그램으로 만들어 주는 방식</strong>을 직접 눌러 체험해 보세요.
              </p>
            </div>

            <div className="playground-grid">
              <div className="flex-col gap-6">
                <div className="chip-container">
                  <button
                    onClick={() => runVibeSimulation('crawl')}
                    className={`prompt-chip ${vibePromptType === 'crawl' ? 'active' : ''}`}
                    disabled={isGenerating}
                  >
                    <Search className="w-4 h-4 dusk-accent" aria-hidden="true" />
                    네이버 부동산 매물 엑셀 크롤러
                  </button>
                  <button
                    onClick={() => runVibeSimulation('adauto')}
                    className={`prompt-chip ${vibePromptType === 'adauto' ? 'active' : ''}`}
                    disabled={isGenerating}
                  >
                    <Send className="w-4 h-4 dusk-accent" aria-hidden="true" />
                    매물 광고 자동 등록 및 예약 관리
                  </button>
                  <button
                    onClick={() => runVibeSimulation('agent')}
                    className={`prompt-chip ${vibePromptType === 'agent' ? 'active' : ''}`}
                    disabled={isGenerating}
                  >
                    <Bot className="w-4 h-4 dusk-accent" aria-hidden="true" />
                    매물번호 입력 포스팅 에이전트팀
                  </button>
                  <button
                    onClick={() => runVibeSimulation('compile')}
                    className={`prompt-chip ${vibePromptType === 'compile' ? 'active' : ''}`}
                    disabled={isGenerating}
                  >
                    <Laptop className="w-4 h-4 dusk-accent" aria-hidden="true" />
                    윈도우 단독 프로그램 .exe 빌드
                  </button>
                </div>

                <div className="form-panel">
                  <div className="flex-col gap-4">
                    <h3 className="pain-title flex-row items-center gap-2">
                      <Laptop className="w-5 h-5 dusk-accent" aria-hidden="true" />
                      자연어로 지시한 바이브 코딩 명령문
                    </h3>
                    <div className="prompt-quote-box">
                      {vibePromptType === 'crawl' && '“네이버 부동산 API의 특정 단지번호를 가져와서 엑셀 파일로 바로 변환해 주는 파이썬 프로그램을 작성해 줘.”'}
                      {vibePromptType === 'adauto' && '“이실장넷과 부동산뱅크에 자동 로그인해서, 엑셀에 정리된 매물 목록을 한 번에 일괄 등록하고 예약 관리까지 해 주는 RPA 프로그램을 만들어 줘.”'}
                      {vibePromptType === 'agent' && '“매물번호만 입력해 주면, 정보수집/웹검색/글작성/썸네일생성/업로더 역할이 체인을 이루어 최종 블로그에 글을 등록하는 에이전트 팀을 구성해 줘.”'}
                      {vibePromptType === 'compile' && '“완성된 파이썬 스크립트 파일을 코딩 모르는 사무원도 원클릭으로 쓸 수 있도록 단독 윈도우 실행프로그램(.exe)으로 패키징 빌드해 줘.”'}
                    </div>
                  </div>

                  <button
                    type="button"
                    className="cta-button cta-button--block"
                    onClick={() => runVibeSimulation(vibePromptType)}
                    disabled={isGenerating}
                  >
                    {isGenerating ? '바이브 코드 빌딩 중…' : '바이브 코드 생성 및 실행'}
                  </button>
                </div>
              </div>

              <div className={`console-panel${isGenerating ? ' is-running' : ''}`}>
                <div className="console-header">
                  <span className="console-title">vibe-compiler-terminal.log</span>
                  {vibeCodeOutput && (
                    <span className="console-status">실행 완료</span>
                  )}
                </div>

                <div className="console-body">
                  {vibeStep === 0 && (
                    <div className="console-empty">
                      <div className="console-empty-icon">
                        <Code className="w-5 h-5 dusk-muted" aria-hidden="true" />
                      </div>
                      <p className="dusk-ink-2">바이브 컴파일러 출력 대기 중</p>
                      <p className="dusk-muted">왼쪽 지시어 항목을 선택하고 실행을 클릭해 주세요.</p>
                    </div>
                  )}

                  {vibeStep >= 1 && (
                    <pre className="console-pre">
                      {vibeConsoleOutput}
                    </pre>
                  )}

                  {vibeStep >= 2 && vibeCodeOutput && (
                    <div className="code-block-section">
                      <p className="code-block-label">생성된 파이썬 코드</p>
                      <div className="editor-flex">
                        <div className="editor-line-numbers">
                          {vibeCodeOutput.split('\n').map((_, idx) => (
                            <div key={idx}>{idx + 1}</div>
                          ))}
                        </div>
                        <pre className="console-pre flex-grow">
                          <code>{vibeCodeOutput}</code>
                        </pre>
                      </div>
                    </div>
                  )}

                  {vibeStep === 3 && (
                    <div className="vibe-success">
                      <div className="vibe-success-banner">
                        빌딩 완료: 실행 프로그램 미리보기
                      </div>
                      <div className="sim-frame">
                        <div className="sim-frame-head">
                          {vibePromptType === 'crawl' && '네이버 부동산 매물 크롤러 v1.0'}
                          {vibePromptType === 'adauto' && '매물 광고 자동 등록기 v1.0'}
                          {vibePromptType === 'agent' && 'AI 에이전트팀 오케스트레이터 v1.0'}
                          {vibePromptType === 'compile' && 'RealtorHelper.exe v1.0'}
                        </div>
                        <div className="sim-frame-body">
                          {vibePromptType === 'crawl' && (
                            <div>
                              <div className="sim-toolbar">
                                <span className="dusk-muted">단지번호</span>
                                <span className="sim-input">107511</span>
                                <span className="sim-pill">수집 시작</span>
                              </div>
                              <div className="sim-table">
                                <div className="sim-table-head">
                                  <span>No</span><span>매물명</span><span>거래</span><span>가격</span><span>평수</span>
                                </div>
                                {[['1', '래미안푸르지오', '매매', '18.5억', '32평'], ['2', '래미안푸르지오', '매매', '19.0억', '34평'], ['3', '래미안푸르지오', '전세', '8.0억', '32평'], ['4', '힐스테이트', '매매', '17.8억', '25평']].map((row, i) => (
                                  <div key={i} className="sim-table-row">
                                    {row.map((cell, j) => <span key={j}>{cell}</span>)}
                                  </div>
                                ))}
                                <div className="sim-note">…외 43건</div>
                              </div>
                              <div className="sim-toolbar" style={{ marginTop: '12px' }}>
                                <span className="sim-pill"><Download className="w-3 h-3" aria-hidden="true" /> 엑셀 다운로드</span>
                                <span className="sim-pill sim-pill--muted"><RefreshCw className="w-3 h-3" aria-hidden="true" /> 새로고침</span>
                              </div>
                              <div className="sim-status-bar">
                                <span className="flex-row items-center gap-2"><CheckCircle className="w-3.5 h-3.5" aria-hidden="true" /> 수집 완료: 47건 (naver_listings.xlsx 저장됨)</span>
                              </div>
                            </div>
                          )}
                          {vibePromptType === 'adauto' && (
                            <div>
                              <div className="sim-toolbar">
                                <span className="dusk-muted">플랫폼</span>
                                <span className="sim-input">이실장넷</span>
                                <span className="dusk-accent">로그인됨</span>
                              </div>
                              <div className="sim-list">
                                {[
                                  { name: '래미안푸르지오 32평 매매', price: '18.5억', status: '등록완료', done: true },
                                  { name: '래미안푸르지오 34평 전세', price: '8.0억', status: '등록완료', done: true },
                                  { name: '아현힐스테이트 25평 매매', price: '12.3억', status: '등록완료', done: true },
                                  { name: '공덕파크자이 28평 매매', price: '15.1억', status: '대기중', done: false }
                                ].map((item, i) => (
                                  <div key={i} className="sim-list-row">
                                    {item.done ? <CheckCircle className="w-3.5 h-3.5 dusk-accent" aria-hidden="true" /> : <Clock className="w-3.5 h-3.5 dusk-accent-2" aria-hidden="true" />}
                                    <span className="dusk-ink flex-grow">{item.name}</span>
                                    <span className="dusk-muted">{item.price}</span>
                                    <span className={item.done ? 'dusk-accent' : 'dusk-accent-2'}>{item.status}</span>
                                  </div>
                                ))}
                                <div className="sim-note">…외 8건 대기 중</div>
                              </div>
                              <div className="sim-progress">
                                <div className="sim-progress-fill" />
                              </div>
                              <div className="sim-toolbar">
                                <span className="sim-pill">일괄 등록 시작</span>
                                <span className="sim-pill sim-pill--muted">예약 설정</span>
                              </div>
                            </div>
                          )}
                          {vibePromptType === 'agent' && (
                            <div>
                              <div className="sim-toolbar">
                                <span className="dusk-muted">매물번호</span>
                                <span className="sim-input">24067</span>
                                <span className="sim-pill">실행</span>
                              </div>
                              <div className="sim-list">
                                {['정보수집봇', '웹검색봇', '글작성봇', '썸네일봇', '업로드봇'].map((name, i) => (
                                  <div key={i} className="sim-list-row">
                                    <span className="dusk-ink" style={{ width: '76px' }}>{name}</span>
                                    <div className="sim-progress flex-grow" style={{ marginBottom: 0 }}>
                                      <div className="sim-progress-fill sim-progress-fill--full" />
                                    </div>
                                    <span className="dusk-accent">완료</span>
                                  </div>
                                ))}
                              </div>
                              <div className="sim-status-bar">
                                <span className="flex-row items-center gap-2"><CheckCircle className="w-3.5 h-3.5" aria-hidden="true" /> 블로그 포스팅 완료</span>
                                <span className="sim-pill">결과 보기</span>
                              </div>
                            </div>
                          )}
                          {vibePromptType === 'compile' && (
                            <div>
                              <div className="sim-module-grid">
                                {[
                                  { icon: Database, name: '매물 수집' },
                                  { icon: Send, name: '광고 등록' },
                                  { icon: FileText, name: '블로그 작성' },
                                  { icon: FileCode, name: '서류 발급' }
                                ].map((item, i) => {
                                  const IconComp = item.icon
                                  return (
                                    <div key={i} className="sim-module-card">
                                      <IconComp className="w-5 h-5 dusk-accent" aria-hidden="true" />
                                      <span>{item.name}</span>
                                    </div>
                                  )
                                })}
                              </div>
                              <div className="sim-log-box">
                                <div className="dusk-muted" style={{ marginBottom: '6px' }}>최근 실행 이력</div>
                                {[['14:30', '매물 수집 47건 완료'], ['14:35', '블로그 포스팅 3건 자동 등록'], ['14:40', '이실장넷 광고 12건 갱신']].map((log, i) => (
                                  <div key={i} className="flex-row gap-3">
                                    <span className="dusk-muted num">{log[0]}</span>
                                    <span className="dusk-ink-2">{log[1]}</span>
                                  </div>
                                ))}
                              </div>
                              <div className="dusk-muted">버전 1.0.0 (상태 정상)</div>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {selectedProgram && (
          <div className="modal-backdrop" onClick={() => setSelectedProgram(null)}>
            <div className="modal-content" role="dialog" aria-modal="true" aria-label={selectedProgram.name} onClick={(e) => e.stopPropagation()}>
              <button onClick={() => setSelectedProgram(null)} className="modal-close" aria-label="닫기">
                ✕
              </button>

              <div className="flex-col gap-6">
                <div className="flex-col gap-2">
                  <h3 className="master-title">{selectedProgram.name}</h3>
                  <p className="vault-dev">{selectedProgram.developer} (등록번호 {selectedProgram.id.toUpperCase()})</p>
                </div>

                <div>
                  <h4 className="track-label">도구 기능 요약</h4>
                  <p className="master-desc">{selectedProgram.description}</p>
                </div>

                <div>
                  <h4 className="track-label">핵심 기능 목록</h4>
                  <ul className="modal-features-list">
                    {selectedProgram.features.map((feat, idx) => (
                      <li key={idx} className="modal-feature-item">
                        <Check className="w-4 h-4 dusk-accent flex-shrink-0" aria-hidden="true" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="modal-card-bottom">
                  <div className="flex-col gap-2">
                    <span className="vault-dev">검증된 현장 성과</span>
                    <span className="vault-impact">{selectedProgram.impact}</span>
                  </div>
                  <button className="modal-btn-disabled" disabled>
                    크루 전용 다운로드
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {showCurriculumModal && (
          <div className="modal-backdrop" onClick={() => setShowCurriculumModal(false)}>
            <div className="modal-content modal-content--wide" role="dialog" aria-modal="true" aria-label="정규과정 핵심 마스터 커리큘럼" onClick={(e) => e.stopPropagation()}>
              <button onClick={() => setShowCurriculumModal(false)} className="modal-close" aria-label="닫기">
                ✕
              </button>

              <div className="flex-col gap-6">
                <div className="section-header" style={{ marginBottom: 0 }}>
                  <h2 className="section-title">코딩 몰라도 만드는 중개업 자동화 — 전체 커리큘럼</h2>
                  <p className="section-desc">
                    총 <strong>7개 섹션 · 42강 VOD (총 4시간 34분 · 150일 수강)</strong> · 실습 프롬프트 및 중개사 AI 클럽 크루 등록 포함. 채팅으로 요청해 내 업무에 꼭 맞는 프로그램을 직접 만들고 고쳐 씁니다.
                  </p>
                </div>

                <div className="master-footer">
                  <h4 className="master-footer-title">
                    <Bot className="w-5 h-5 dusk-accent" aria-hidden="true" />
                    강의 목표 및 진행 방식
                  </h4>
                  <p className="master-desc">
                    대표님이 매일 하는 업무 중 가장 귀찮은 일 하나를 직접 만든 프로그램에 맡기는 것이 목표입니다. 코딩을 배우지 않고 채팅으로 AI에게 지시하는 방식으로, 매물 수집·광고 업데이트·블로그·부동산 홈페이지·매물장까지 처음부터 그대로 따라 만듭니다.
                  </p>
                </div>

                <div className="timeline">
                  <div className="timeline-content">
                    <h3>
                      <Sparkles className="w-5 h-5 dusk-accent" aria-hidden="true" />
                      <span>섹션 1. 누구나 쉽게 시작하는 중개업 자동화 첫걸음 (4강)</span>
                    </h3>
                    <p className="master-desc">환경 세팅을 한 번에 끝내고, 오류가 나도 혼자 고치는 법까지 익힙니다.</p>
                    <ul className="timeline-list">
                      <li><Check className="w-3.5 h-3.5 dusk-accent inline mr-1.5" aria-hidden="true" />중개업에 AI가 필요한 진짜 이유 · 바이브 코딩과 지시의 기술</li>
                      <li><Check className="w-3.5 h-3.5 dusk-accent inline mr-1.5" aria-hidden="true" />한 번만 세팅하면 끝나는 최적화 환경 세팅 · 오류 혼자 고치는 법</li>
                    </ul>
                  </div>

                  <div className="timeline-content">
                    <h3>
                      <Search className="w-5 h-5 dusk-accent" aria-hidden="true" />
                      <span>섹션 2. 복붙으로 끝내는 네이버 부동산 데이터 수집 (5강)</span>
                    </h3>
                    <p className="master-desc">특정 단지·주변 단지·지역 매물 엑셀 수집기와 매물광고 순위 조회 프로그램을 만듭니다.</p>
                    <ul className="timeline-list">
                      <li><Check className="w-3.5 h-3.5 dusk-accent inline mr-1.5" aria-hidden="true" />네이버 부동산 데이터 주문 원리 · 특정 단지/주변 단지/특정 지역 매물 수집기</li>
                      <li><Check className="w-3.5 h-3.5 dusk-accent inline mr-1.5" aria-hidden="true" />내 매물광고 순위 조회 프로그램 제작</li>
                    </ul>
                  </div>

                  <div className="timeline-content">
                    <h3>
                      <Send className="w-5 h-5 dusk-accent-2" aria-hidden="true" />
                      <span>섹션 3. 클릭·타이핑을 나 대신하는 웹브라우저 자동화 (5강)</span>
                    </h3>
                    <p className="master-desc">자동 로그인, 블로그 포스팅, 매물광고 업데이트와 매일 정해진 시간 예약 실행까지 구축합니다.</p>
                    <ul className="timeline-list">
                      <li><Check className="w-3.5 h-3.5 dusk-accent inline mr-1.5" aria-hidden="true" />셀렉터와 자동 로그인 · 블로그 포스팅 자동화(로그인~임시저장)</li>
                      <li><Check className="w-3.5 h-3.5 dusk-accent inline mr-1.5" aria-hidden="true" />매물광고 업데이트 자동화 · GitHub Actions 예약 실행 · AI 브라우저 자동화</li>
                    </ul>
                  </div>

                  <div className="timeline-content">
                    <h3>
                      <Bot className="w-5 h-5 dusk-accent" aria-hidden="true" />
                      <span>섹션 4. 부동산에 AI 직원 채용하기 (4강)</span>
                    </h3>
                    <p className="master-desc">매물번호만 입력하면 스스로 일하는 블로그 매물광고 AI 에이전트와 나만의 에이전트를 만듭니다.</p>
                    <ul className="timeline-list">
                      <li><Check className="w-3.5 h-3.5 dusk-accent inline mr-1.5" aria-hidden="true" />스스로 일하는 AI 에이전트 이해 · 쪼개기와 업무 매뉴얼 워크플로우</li>
                      <li><Check className="w-3.5 h-3.5 dusk-accent inline mr-1.5" aria-hidden="true" />블로그 매물광고 에이전트 및 나만의 커스텀 에이전트 구축</li>
                    </ul>
                  </div>

                  <div className="timeline-content">
                    <h3>
                      <Laptop className="w-5 h-5 dusk-accent-2" aria-hidden="true" />
                      <span>섹션 5. 바탕화면에서 실행하고 인터넷에 띄우는 빌드와 배포 (5강)</span>
                    </h3>
                    <p className="master-desc">윈도우 단독 실행 파일(.exe), 크롬 확장 프로그램, 내 부동산 홈페이지와 매물장(고객관리)까지 완성합니다.</p>
                    <ul className="timeline-list">
                      <li><Check className="w-3.5 h-3.5 dusk-accent inline mr-1.5" aria-hidden="true" />바탕화면 더블클릭 실행 파일(.exe) · 크롬 확장 프로그램 빌드</li>
                      <li><Check className="w-3.5 h-3.5 dusk-accent inline mr-1.5" aria-hidden="true" />AI가 추천하는 부동산 홈페이지 제작 · 내 업무 최적화 매물장 프로그램 제작</li>
                    </ul>
                  </div>

                  <div className="timeline-content">
                    <h3>
                      <Wrench className="w-5 h-5 dusk-accent" aria-hidden="true" />
                      <span>섹션 6. 커스텀 프로그램 개발 노하우 &amp; 중개업 AI 활용의 본질 (5강)</span>
                    </h3>
                    <p className="master-desc">내 업무에 필요한 프로그램을 AI와 기획(PRD)하고 모듈화해 평생 응용하는 방법을 다룹니다.</p>
                    <ul className="timeline-list">
                      <li><Check className="w-3.5 h-3.5 dusk-accent inline mr-1.5" aria-hidden="true" />문제에서 시작하는 역발상 학습법 · AI 인터뷰 기법으로 기획서(PRD) 작성</li>
                      <li><Check className="w-3.5 h-3.5 dusk-accent inline mr-1.5" aria-hidden="true" />프롬프트 아카이빙·모듈화 · 플랜모드/스킬/플러그인 활용 · 번 시간 활용 전략</li>
                    </ul>
                  </div>

                  <div className="timeline-content">
                    <h3>
                      <Layers className="w-5 h-5 dusk-accent-2" aria-hidden="true" />
                      <span>섹션 7. 중개사들이 신청한 커스텀 프로그램 만들기 (14강 · 순차 오픈)</span>
                    </h3>
                    <p className="master-desc">현업 중개사 수강생들이 직접 신청한 실전 자동화 프로그램 14종의 제작 과정을 그대로 공개합니다.</p>
                    <ul className="timeline-list">
                      <li><Check className="w-3.5 h-3.5 dusk-accent inline mr-1.5" aria-hidden="true" />공공데이터·공시지가 API · 건축물대장 쇼츠 제작 · 대법원 경매·교차로·1층 상가 매물 수집</li>
                      <li><Check className="w-3.5 h-3.5 dusk-accent inline mr-1.5" aria-hidden="true" />신규 매물 카톡 알리미 · 임대차 만기 알리미 · 카드뉴스 정기발송 · 구글시트 매물광고 자동화</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {showQuizModal && (
          <div className="modal-backdrop" onClick={() => setShowQuizModal(false)}>
            <div className="modal-content modal-content--quiz" role="dialog" aria-modal="true" aria-label="프리패스 합격 가능성 자가 진단기" onClick={(e) => e.stopPropagation()}>
              <button onClick={() => setShowQuizModal(false)} className="modal-close" aria-label="닫기">
                ✕
              </button>

              <div className="flex-col gap-6">
                <div className="section-header" style={{ marginBottom: 0 }}>
                  <h2 className="section-title">프리패스 합격 가능성 자가 진단기</h2>
                  <p className="section-desc">
                    간단한 3가지 질문을 통해 내게 가장 적합한 교육 과정을 진단받으세요. 진단 결과는 하단의 등록 신청서에 즉시 반영됩니다.
                  </p>
                </div>

                <div className="quiz-card-box">
                  {quizStep < quizQuestions.length ? (
                    <div className="flex-col gap-6">
                      <div className="flex-row items-center justify-between">
                        <span className="dusk-accent-2 num">질문 {quizStep + 1} / {quizQuestions.length}</span>
                        <span className="dusk-muted">진행 중</span>
                      </div>
                      <h3 className="master-title">
                        {quizQuestions[quizStep].q}
                      </h3>
                      <div className="flex-col gap-3">
                        {quizQuestions[quizStep].a.map((opt, idx) => (
                          <button
                            key={idx}
                            onClick={() => handleQuizAnswer(idx)}
                            className="quiz-option-btn"
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div className="flex-col gap-6 items-center" style={{ textAlign: 'center' }}>
                      <div className="join-icon-wrap">
                        <Gift className="w-6 h-6" aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="success-title">진단이 모두 완료되었습니다!</h3>
                        <p className="success-desc">
                          중개사님의 진단 결과 추천되는 최적의 매칭 트랙은 아래와 같습니다.
                        </p>
                        <div className="quiz-result-box">
                          {quizResult === 'fasttrack' ? (
                            <>
                              <strong className="dusk-accent">프리패스 트랙: 즉시 합류 대상</strong>
                              <p className="master-desc" style={{ marginTop: '8px' }}>
                                이미 AI나 툴의 이해도가 훌륭하십니다. 교육 참가를 거치지 않고 나만의 자동화 도구를 기여하여 즉시 비밀창고를 무제한 잠금 해제할 수 있습니다.
                              </p>
                              <div className="quiz-info-callout">
                                <Info className="w-4 h-4 flex-shrink-0 mt-0.5" aria-hidden="true" />
                                <div>
                                  <strong>신청 방법:</strong> 공유 가능한 프로그램을 본인의 구글 드라이브에 업로드한 후, 아래 프리패스 신청하기 버튼을 통해 연결되는 1:1 오픈채팅방에 해당 공유 링크를 함께 전달해 주세요.
                                </div>
                              </div>
                            </>
                          ) : (
                            <>
                              <strong className="dusk-accent">정규과정 참가 트랙</strong>
                              <p className="master-desc" style={{ marginTop: '8px' }}>
                                기초부터 탄탄하게 다지는 정규 교육 참가를 권장합니다. 코중사와 함께 정규과정을 통해 중개업 자동화 프로그램을 직접 빌드할 수 있는 능력을 탑재합니다.
                              </p>
                            </>
                          )}
                        </div>
                        <p className="vault-dev">
                          진단 완료 결과에 따라 하단 합류 안내 트랙이 자동으로 설정되었습니다.
                        </p>
                      </div>
                      <div className="flex-row gap-3" style={{ width: '100%', maxWidth: '340px' }}>
                        {quizResult === 'fasttrack' ? (
                          <a
                            href="https://open.kakao.com/o/suLtTcYh"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="cta-button flex-grow"
                            onClick={() => setShowQuizModal(false)}
                          >
                            프리패스 신청하기
                          </a>
                        ) : (
                          <a
                            href="#join"
                            className="cta-button flex-grow"
                            onClick={() => setShowQuizModal(false)}
                          >
                            신청서 확인하기
                          </a>
                        )}
                        <button onClick={resetQuiz} className="secondary-button flex-grow">
                          다시 검사하기
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        <section id="reviews" className="section-band">
          <div className="container">
            <div className="split-header">
              <h2 className="section-title">정규과정 이수 후기</h2>
              <p className="section-desc">
                막막한 두려움을 안고 출발한 현업 중개사들이 직접 부딪히며 느낀 솔직한 이야기입니다.
              </p>
            </div>

            <div className="testimonial-grid">
              <div className="testimonial-card">
                <p className="testimonial-quote">
                  “결국 코딩은 AI가 하고, 저는 역할, 목표, 형식만 잘 지시하면 되는 거더라고요. 작게 하나씩 따라 하다 보니 어느새 저도 모르게 자동화 프로그램이 만들어져 있어서 신기하고 소름 돋았습니다.”
                </p>
                <span className="testimonial-author">개업 공인중개사</span>
              </div>
              <div className="testimonial-card">
                <p className="testimonial-quote">
                  “영어 단어도 이해하기 어렵고 여러 모듈이 너무 복잡해서 아예 엄두를 못 냈는데, 코중사님 유튜브를 보고 호기심에 한 번 따라 해 봤습니다. 어라 이게 되네? 하는 순간 마인드가 완전히 바뀌었습니다.”
                </p>
                <span className="testimonial-author">개업 공인중개사</span>
              </div>
              <div className="testimonial-card">
                <p className="testimonial-quote">
                  “막힐 때 나오는 에러 코드를 그대로 챗창에 물어보면 된다는 강사님의 말이 가장 위로가 되었어요. 이제는 컴퓨터 앞에 앉으면 클로드부터 켜는 습관이 생겼습니다.”
                </p>
                <span className="testimonial-author">소속 공인중개사</span>
              </div>
              <div className="testimonial-card">
                <p className="testimonial-quote">
                  “저의 솔직한 고백이 있다면, 제 주위에 있는 로컬 경쟁 중개사분들은 부디 평생 이 눈을 뜨지 않기만을 바랄 뿐입니다… 하하하.”
                </p>
                <span className="testimonial-author">개업 공인중개사</span>
              </div>
            </div>
          </div>
        </section>

        <section id="latest-guides" className="section-band">
          <div className="container flex-col gap-8">
            <div className="vault-head-row">
              <div>
                <h2 className="section-title">최신 AI 실무 가이드 &amp; 인사이트</h2>
                <p className="section-desc" style={{ marginTop: '12px' }}>
                  현업 공인중개사를 위한 바이브 코딩 자동화 구축 가이드와 생성형 검색(GEO) 마케팅 실전 아티클입니다.
                </p>
              </div>
              <a href="/news" className="secondary-button">
                <span>전체 34개 가이드 보기</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>

            <div className="vault-grid">
              {[
                {
                  id: 34,
                  category: '실무자동화',
                  date: '2026-12-14',
                  title: '부동산 광고비 절감 2가지: 스마트콜·AI 성과 분석',
                  desc: '네이버 스마트콜 채널별 가상번호 분리와 AI 브라우저(에고 라이트) 성과 대시보드 자동화로 줄줄 새는 부동산 광고비를 절감하고 실제 문의 경로를 숫자로 확인하는 방법을 안내합니다.'
                },
                {
                  id: 8,
                  category: 'AI인사이트',
                  date: '2026-11-23',
                  title: '공인중개사 AI 매출 3원칙: 반복 업무 30분 자동화',
                  desc: '자동화 프로그램을 여러 개 만들어도 현업에서 쓰지 않거나 고객이 체감하지 못하면 매출은 오르지 않으므로, 매일 30분 이상 반복되는 단순 업무부터 자동화해야 합니다.'
                },
                {
                  id: 7,
                  category: 'AI인사이트',
                  date: '2026-11-20',
                  title: '공인중개사 AI 활용 4단계 계급도와 상위 1% 자동화',
                  desc: '오픈AI 공동 창업자 안드레 카파시는 전 세계 AI 사용자를 활용 깊이에 따라 4단계 깔때기 구조로 분류했으며, 공인중개사가 상위 1%로 도약하는 실무 자동화 전략을 안내합니다.'
                },
                {
                  id: 6,
                  category: '실무자동화',
                  date: '2026-11-18',
                  title: 'AI 브라우저 0원 구축: 건축물대장·매물광고 자동화',
                  desc: 'AI 브라우저는 채팅 한 줄로 세움터 건축물대장 발급부터 CP사 매물광고 업데이트까지 직접 로그인하고 클릭해 처리해 주는 공인중개사 전용 AI 웹 비서입니다.'
                },
                {
                  id: 5,
                  category: '실무자동화',
                  date: '2026-09-16',
                  title: '무료 매물장·고객관리 앱 5분 제작 (구독료 0원)',
                  desc: '구글 계정 하나만으로 매월 구독료 0원, 외근 중 스마트폰에서도 바로 확인·등록할 수 있는 나만의 매물장·고객관리 웹앱을 5분 만에 만들 수 있습니다.'
                },
                {
                  id: 4,
                  category: '실무자동화',
                  date: '2026-09-04',
                  title: '통화녹음 고객 DB 자동 정리: Gemini 무료 코드',
                  desc: '손님과 통화 후 녹음 파일을 구글 드라이브 폴더에 올리기만 하면, Gemini AI가 전사·요약·의뢰 조건 분류를 마쳐 구글 시트 고객 DB에 자동 누적합니다.'
                },
                {
                  id: 3,
                  category: '실무자동화',
                  date: '2026-08-22',
                  title: '공시가격·보증보험 1초 조회 및 보유세 계산기 제작',
                  desc: 'V-World + 카카오 OpenAPI를 AI 코딩 에이전트에 연동하면 채팅창에 주소만 입력해 연도별 공시가격 조회와 보증보험 가입 판정을 1초 만에 끝낼 수 있습니다.'
                },
                {
                  id: 2,
                  category: 'GEO마케팅',
                  date: '2026-08-08',
                  title: '공인중개사 GEO 마케팅: 챗GPT 부동산 추천 선점법',
                  desc: '검색 이용자의 절반 이상이 챗GPT·제미나이 등 AI 검색을 활용하는 시대에, 구글 비즈니스 프로필 등록과 리뷰 관리로 우리 부동산을 AI 추천 후보에 올리는 GEO 전략을 안내합니다.'
                },
                {
                  id: 23,
                  category: '실무자동화',
                  date: '2026-03-06',
                  title: '건축물대장 1초 조회: 로그인 없는 클로드 MCP 연동',
                  desc: '공공데이터포털 건축물대장 오픈 API와 건축물대장 MCP를 연동하면 정부24 로그인 없이 채팅 한 줄만으로 일반·집합 건축물대장 데이터를 1초 만에 즉시 조회할 수 있습니다.'
                }
              ].map((guide) => (
                <a
                  key={guide.id}
                  href={`/news/${guide.id}`}
                  className="vault-card guide-link-card spotlight"
                >
                  <div className="flex-row justify-between items-center">
                    <span className="vault-tag">{guide.category}</span>
                    <span className="vault-dev">{guide.date}</span>
                  </div>
                  <h3 className="vault-title">
                    <span>{guide.title}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 dusk-muted flex-shrink-0" aria-hidden="true" />
                  </h3>
                  <p className="vault-desc">
                    {guide.desc}
                  </p>
                  <div className="vault-card-footer">
                    <span className="vault-impact">작성자: 코중사 · 실무 가이드 읽기</span>
                    <span className="vault-more">/news/{guide.id}</span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section id="faq" className="section-band--well">
          <div className="container">
            <div className="split-header">
              <h2 className="section-title">처음 오신 중개사님들이 가장 많이 묻는 질문</h2>
              <p className="section-desc">
                AI가 처음이라 헷갈리는 부분들을 쉬운 말로 정리했습니다. 궁금한 항목을 눌러 바로 확인해 보세요.
              </p>
            </div>

            <div className="faq-list">
              <details className="faq-item" open>
                <summary className="faq-question">
                  Q1. 이미 만들어진 프로그램을 받아서 바로 쓸 수 있나요, 아니면 만드는 법을 배우는 건가요?
                </summary>
                <p className="faq-answer">
                  <strong>둘 다입니다!</strong> 먼저 <strong>총 7개 섹션 · 42강 정규 VOD(150일 수강)</strong>에서 코딩을 배우지 않고 채팅으로 내 업무 도구를 만드는 법을 익히고, 강의를 따라 만든 내 프로그램 1개를 클럽에 공유(기한 제한 없음)해 정예 크루가 되시면 동료 중개사들이 이미 만들어 검증한 <strong>비밀창고의 수많은 완성 프로그램(계속 추가 중)도 소스코드까지 무제한 다운로드</strong>해 사용하실 수 있습니다.
                </p>
              </details>

              <details className="faq-item" open>
                <summary className="faq-question">
                  Q2. 네이버 부동산 말고 블로그 포스팅, 고객관리, 매물관리 프로그램도 있나요?
                </summary>
                <p className="faq-answer">
                  <strong>네, 모두 다루고 준비되어 있습니다.</strong> 정규 VOD 커리큘럼에서 직접 <strong>네이버 부동산 매물 수집·광고 순위·업데이트 예약, 블로그 자동 포스팅 AI 직원, 내 부동산 홈페이지, 내 업무 맞춤 매물장(고객관리)</strong>을 만들고, 비밀창고에도 공적장부 발급·임대차 만기 알리미·통화녹음 고객 DB 등 40종 이상의 실무 프로그램이 공유되어 있으며 계속 늘어나고 있습니다.
                </p>
              </details>

              <details className="faq-item">
                <summary className="faq-question">
                  Q3. 컴퓨터가 익숙하지 않고 코딩은 한 번도 해본 적이 없는데 따라갈 수 있을까요?
                </summary>
                <p className="faq-answer">
                  <strong>네, 실제 64세 수강생도 직접 자동화 프로그램을 만들어 실무에 적용하고 계십니다.</strong> 코딩을 외우는 강의가 아니라 채팅으로 원하는 작업을 설명하는 방식이며, 환경 세팅부터 오류를 혼자 고치는 법, 바탕화면 아이콘 더블클릭으로 실행되는 프로그램 완성까지 42강에 걸쳐 차근차근 안내합니다.
                </p>
              </details>

              <details className="faq-item">
                <summary className="faq-question">
                  Q4. "프로그램 1개 공유"가 부담스러운데, 초보자도 만들 수 있을까요?
                </summary>
                <p className="faq-answer">
                  <strong>기한 제한이 없고, 강의를 따라 만들기만 해도 충분합니다.</strong> 처음부터 혼자 만드는 것이 아니라 42강 VOD와 실습 프롬프트를 따라 내 사무실에 필요한 프로그램 1개를 완성한 뒤 공유해 주시면 정예 크루로 등업되어 비밀창고 전체 프로그램을 소스코드까지 무제한 이용하실 수 있습니다. 막히는 부분은 1:1 문의와 커뮤니티에서 함께 해결합니다.
                </p>
              </details>

              <details className="faq-item">
                <summary className="faq-question">
                  Q5. 비밀창고에서 받아온 프로그램들을 내 중개사무실 양식에 맞게 고쳐서 쓸 수도 있나요?
                </summary>
                <p className="faq-answer">
                  <strong>네, 소스코드까지 모두 공유되기 때문에 자유롭게 수정·조합할 수 있습니다.</strong> 강의에서 AI에게 수정을 시키는 원리를 함께 배우므로, 비밀창고의 모든 프로그램을 우리 동네 단지명·내 블로그 스타일·사무실 양식에 맞게 레고 블록처럼 고쳐서 월 구독료 없이 평생 활용하실 수 있습니다.
                </p>
              </details>
            </div>
          </div>
        </section>

        <section id="join" className="join-section">
          <div className="container join-container">
            <div className="join-vision-header">
              <p className="join-vision-lead">
                만드는 법을 배우고, 계속 늘어나는 비밀창고 실무 프로그램까지 내 것으로 만드는
              </p>
              <h2 className="join-vision-title">
                코딩 몰라도 만드는 중개업 자동화 VOD 올인원
              </h2>
            </div>

            <div className="join-offer-card">
              <div className="join-offer-copy">
                <span className="join-offer-badge">VOD ALL-IN-ONE · 7개 섹션 42강 · 150일 수강</span>
                <h3 className="join-offer-title">중개사AI클럽 정규 VOD 올인원 신청하기</h3>
                <p className="join-offer-desc">
                  총 7개 섹션 · 42강(4시간 34분) VOD와 실습 프롬프트, 중개사 AI 클럽 크루 등록이 모두 포함됩니다. 내 프로그램 1개 공유(기한 제한 없음)로 정예 크루 등업 시 비밀창고 전체 프로그램(지속 업데이트)을 소스코드까지 무제한 다운로드하실 수 있습니다.
                </p>
                <div className="join-offer-perks">
                  <span className="join-offer-perk">
                    <CheckCircle className="w-3.5 h-3.5 dusk-accent" aria-hidden="true" />
                    총 7개 섹션 · 42강 VOD (150일 수강)
                  </span>
                  <span className="join-offer-perk">
                    <CheckCircle className="w-3.5 h-3.5 dusk-accent" aria-hidden="true" />
                    실습 프롬프트 &amp; 중개사 AI 클럽 크루 등록
                  </span>
                  <span className="join-offer-perk">
                    <CheckCircle className="w-3.5 h-3.5 dusk-accent" aria-hidden="true" />
                    정예 크루 등업 시 비밀창고 전체 무제한 다운로드
                  </span>
                </div>
              </div>

              <div className="join-offer-action">
                <a
                  href="https://cojungsa.liveklass.com/classes/317917?utm_source=club&utm_medium=referral&utm_content=club_bottom"
                  onClick={() => trackCourseClick('club_bottom', 'https://cojungsa.liveklass.com/classes/317917?utm_source=club&utm_medium=referral&utm_content=club_bottom')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cta-button cta-button--lg cta-button--block"
                >
                  <span>정규과정 VOD 수강 신청하기</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <div className="footer-logo">
            <div className="footer-logo-box">
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
            </div>
            <span className="footer-logo-text">중개사 AI 클럽</span>
          </div>
          <div className="footer-meta">
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginBottom: '8px', fontSize: '0.82rem' }}>
              <a href="/about" style={{ color: 'var(--color-text-secondary)', textDecoration: 'none', fontWeight: 500 }}>소개</a>
              <a href="/authors/admin-park" style={{ color: 'var(--color-accent)', textDecoration: 'none', fontWeight: 600 }}>운영자 소개 (코중사)</a>
              <a href="/news" style={{ color: 'var(--color-text-secondary)', textDecoration: 'none' }}>AI 뉴스 &amp; 실무 가이드</a>
              <a href="/contact" style={{ color: 'var(--color-text-secondary)', textDecoration: 'none', fontWeight: 500 }}>문의</a>
              <a href="/privacy" style={{ color: 'var(--color-text-secondary)', textDecoration: 'none', fontWeight: 600 }}>개인정보처리방침</a>
              <a href="https://www.youtube.com/channel/UCk6gvijn5opo3eFTrAyG9bA" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--color-text-secondary)', textDecoration: 'none' }}>코중사 유튜브</a>
              <a href="https://blog.naver.com/masuguri" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--color-text-secondary)', textDecoration: 'none' }}>네이버 블로그</a>
              <a href="https://www.threads.com/@coding_x_realtor" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--color-text-secondary)', textDecoration: 'none' }}>스레드</a>
              <a href="https://cafe.naver.com/airealtor" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--color-text-secondary)', textDecoration: 'none' }}>중개사 AI 클럽 카페</a>
              <a href="https://open.kakao.com/o/gNO9I4Jh" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--color-text-secondary)', textDecoration: 'none' }}>자동화 단톡방</a>
            </div>
            <div>
              &copy; 2026 중개사 AI 클럽 (Co-Build, Share, Synergize). 모든 문서 자료는 정예 크루 독점적 자산입니다.
            </div>
            <div className="footer-cookie">
              본 사이트는 방문 분석을 위해 Google Analytics와 Meta 픽셀(쿠키)을 사용합니다.
            </div>
          </div>
        </div>
      </footer>

      {showNotification && (
        <div className="toast-notification" role="status" aria-live="polite">
          <ShieldCheck className="w-4 h-4 dusk-accent" aria-hidden="true" />
          <span>성공적으로 클립보드에 복사되었습니다!</span>
        </div>
      )}
    </div>
  )
}
