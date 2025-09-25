1. git init
2. GitHub Repository
	> Second-MonthTest-250925
3. Workflow.md
	> 작업 순서 흐름 파악
4. Readme.md					Docs: 요구사항(readme.md), 작업흐름(workflow.md) 파일 추가
	> 요구사항
5. .gitignore
	> node_modules, .env		Feat: gitignore 추가
6. branch main
	> ** 디렉터리 구조 생성 **
		250925/
		├── view/
		│	└── view/boards
		│		└── index.html	// 메인 *static
		│		└── list.html	// 목록
		│		└── view.html	// 목록 상세
		│		└── write.html	// 목록 생성
		│		└── edit.html	// 목록 수정
		├── controllers/
		│	└── board.controller.js
		├── routes/
		│	└── board.routes.js
		├── data/
		│	└── board.data.js
		└── server.js
	> ** 초기 설정 **
		- 프로젝트 초기화		Chore: 프로젝트 구조 설정 및 초기화(package.json)
		- express 설치			
		- nunjucks 설치			Build: express 모듈, nunjucks 템플릿 엔진 설치
7. branch develop
	> ** 작업 공간 **
		- board.data.js			Feat: DB역할을 대신할 저장소 추가
		- server.js				Feat: 초기 모듈화 및 경로, 서버 포트 작성
		- board.routes.js		Feat: uri 및 controller에서 처리할 데이터 설정
		- board.controller.js	Feat: 게시판 CRUD 요청 및 응답 처리 작성

# commit msg
*	Feat	    기능 추가
*	Fix			기능 수정
*	Docs		문서 수정
*	Chore		빌드 업데이트
*	Build		빌드 수정
