/* Table of contents for both courses: the only copy. Used by index.html and lesson.html. */
/* week: [en, ko, weak spot?, why en, why ko, [day en, day ko, weak spot?] x4 or x5]. Day 5 is the weekly test when four days are given. */
const TEST=['Weekly test and weak-spot review','주간 시험, 약점 복습'];
const C=[
{n:['Calculus 12','고3 과정'],id:'d',w:[
['Functions and powers','함수와 거듭제곱',0,'Many calculus mistakes are really algebra mistakes.','미적분 오답은 기초 계산에서 많이 나와요.',[['A function is a machine','함수는 기계'],['Two machines in a row, f(g(x))','기계 이어 붙이기 f(g(x))',1],['Factoring and fractions','인수분해와 분수식'],['Negative and fraction powers','음수 지수, 분수 지수',1]]],
['Log and ln','로그와 자연로그',1,'A log asks one question: which power?','로그의 질문은 하나예요. "몇 제곱?"',[['Exponential growth','지수함수와 증가'],['What a log asks','로그가 묻는 것',1],['The number e and ln','수 e와 ln',1],['Log laws and equations','로그 법칙과 방정식',1]]],
['Limits','극한',0,'A limit asks where you are heading, not where you are.','극한은 지금 위치가 아니라 향하는 곳이에요.',[['Unit circle and inverse trig','단위원과 역삼각함수'],['Limits from tables and graphs','표와 그래프로 극한'],['Limits by algebra','식으로 극한'],['One-sided limits, piecewise functions','한쪽 극한, 조각 함수']]],
['Derivative begins','미분의 시작',0,'Average speed over a tiny time becomes speed right now.','아주 짧은 시간의 평균 속도가 순간 속도예요.',[['Limits at infinity','무한대 극한'],['Continuity and the IVT','연속과 중간값 정리'],['Average to instantaneous rate','평균에서 순간 변화율로'],['Derivative from the definition','정의로 미분하기']]],
['Power rule','거듭제곱 미분',1,'See why the power comes down before you use it.','지수가 왜 내려오는지 보고 나서 써요.',[['Power rule: pattern and reason','power rule의 규칙과 이유',1],['Roots and 1/x as powers','루트와 1/x 바꿔 미분',1],['Sums and tangent lines','합의 미분, 접선'],['Product and quotient rules','곱과 몫의 미분']]],
['Chain rule','합성함수 미분',1,'A whole week on one rule, from gears to exam questions.','한 규칙에 한 주. 톱니바퀴부터 시험 문제까지.',[['Gears: why we multiply','톱니바퀴: 왜 곱할까',1],['Spot the outside and inside','바깥과 안쪽 찾기',1],['Chain with powers and roots','거듭제곱, 루트와 chain',1],['Chain with product and quotient','곱, 몫과 chain',1]]],
['Derivatives of ln, log, e','ln, log, e의 미분',1,'Weeks 2 and 6 meet here.','2주차와 6주차가 여기서 만나요.',[['e to the x, and e to the inside','e의 거듭제곱 미분',1],['ln x and log x','ln x와 log x 미분',1],['Trig and inverse trig','삼각, 역삼각함수 미분'],['Implicit, log and second derivatives','음함수, 로그 미분법, 이계도함수',1]]],
['Graphs','그래프 분석',0,'The derivative tells you the shape without plotting.','미분을 보면 그래프 모양을 알 수 있어요.',[['Rising and falling','증가와 감소'],['Concavity','오목과 볼록'],['Match f, its first and second derivative','f와 도함수 그래프 짝짓기'],['Differentiability and the MVT','미분가능성과 평균값 정리']]],
['Rates and best values','변화율과 최적화',0,'Word problems, one sentence at a time.','문장제를 한 문장씩 풀어요.',[['Related rates: the chain rule in time','관련 변화율',1],['Related rates practice','관련 변화율 연습',1],['Optimization','최대, 최소 문제'],["Newton's method",'뉴턴 방법'],['Midterm test','중간시험']]],
['Integrals','적분의 시작',0,'Add up thin slices to get a whole.','얇은 조각을 더해 전체를 구해요.',[['Antiderivatives, and 1/x gives ln','역도함수, 1/x는 ln',1],['Riemann sums','리만 합'],['Trapezoids and definite integrals','사다리꼴과 정적분'],['Fundamental theorem','미적분의 기본정리']]],
['Integration methods','적분 기법',0,'Substitution is the chain rule played backwards.','치환적분은 chain rule 거꾸로예요.',[['Substitution: chain rule backwards','치환적분: chain 거꾸로',1],['Substitution with ln and e','ln, e와 치환적분',1],['Integration by parts','부분적분'],['Which method?','어떤 방법을 쓸까']]],
['Using integrals','적분 활용',0,'Area, volume and growth from one idea.','넓이, 부피, 성장이 한 아이디어예요.',[['Area and average value','넓이와 평균값'],['Volumes of solids','입체의 부피'],['Differential equations and ln','미분방정식과 ln',1],['Slope fields, initial values','기울기장, 초기값']]],
['Final review','총정리',0,'Two full mock exams, with every mistake explained.','모의시험 두 번, 모든 오답을 풀이해요.',[['Power and chain clinic','power, chain 집중 교정',1],['Log and ln clinic','log, ln 집중 교정',1],['Mock exam 1','모의시험 1'],['Fix every mistake','오답 모두 고치기'],['Mock exam 2','모의시험 2']]]]},
{n:['University prep','대학 1~2학년'],id:'u',w:[
['Precise limits','엄밀한 극한',0,'From "gets close" to "how close".','"가까워진다"에서 "얼마나"로.',[['How close is close?','얼마나 가까워야 가까울까?'],['Epsilon and delta on a curve','곡선에서 엡실론, 델타'],['Limit laws and squeeze','극한 법칙, 조임 정리'],['How to read a proof','증명 읽는 법']]],
['Derivatives, deeper','미분 심화',1,'Your weak rules, now at university speed.','약했던 규칙을 대학 속도로.',[['Chain rule in long chains','여러 겹 chain rule',1],["L'Hôpital's rule","로피탈 정리"],['Log differentiation','로그 미분법',1],['Linear approximation','선형 근사']]],
['Integration skills 1','적분 기법 1',0,'Build a toolbox, one tool a day.','하루에 도구 하나씩.',[['Substitution, faster','빠른 치환적분',1],['Parts, twice','부분적분 두 번'],['Powers of sin and cos','sin, cos 거듭제곱 적분'],['Trig substitution','삼각치환']]],
['Integration skills 2','적분 기법 2',0,'What if the area never ends?','끝이 없는 넓이는 얼마일까?',[['Partial fractions and ln','부분분수와 ln',1],['Improper integrals','이상적분'],['Arc length and work','곡선 길이와 일'],['Probability with integrals','적분과 확률']]],
['Sequences and series','수열과 급수',0,'Add forever and still get a number.','영원히 더해도 수 하나가 나와요.',[['Sequences','수열의 극한'],['Geometric series','등비급수'],['Comparison and integral tests','비교, 적분 판정법'],['Ratio and alternating tests','비율, 교대 판정법']]],
['Taylor series','테일러 급수',0,'Copy any smooth curve with powers of x.','x의 거듭제곱으로 곡선을 따라 그려요.',[['Power series','거듭제곱급수'],['Taylor polynomials','테일러 다항식'],['Series of e, sin, cos, ln','e, sin, cos, ln의 급수',1],['How big is the error?','오차의 크기']]],
['Vectors and matrices','벡터와 행렬',0,'A second subject begins: linear algebra.','새 과목, 선형대수의 시작.',[['Vectors and the dot product','벡터와 내적'],['Systems and row reduction','연립방정식과 행 줄이기'],['Matrices as machines','기계로 보는 행렬'],['Inverse matrices','역행렬']]],
['Eigenvalues','고유값',0,'Find the directions a matrix only stretches.','행렬이 늘리기만 하는 방향을 찾아요.',[['Determinants as area','넓이로 보는 행렬식'],['Span, basis, dimension','생성, 기저, 차원'],['Eigenvalues and eigenvectors','고유값과 고유벡터'],['Diagonalization','대각화']]],
['Many variables','다변수 미분',0,'Year 2 starts: hills instead of curves.','2학년 시작. 곡선 대신 언덕.',[['Surfaces and level curves','곡면과 등고선'],['Partial derivatives','편미분'],['Chain rule with many inputs','다변수 chain rule',1],['Gradient and best values','기울기 벡터와 최적화']]],
['Multiple integrals','중적분',0,'Volume under a surface, slice by slice.','곡면 아래 부피를 조각내어.',[['Double integrals','이중적분'],['Swapping the order','적분 순서 바꾸기'],['Polar coordinates','극좌표'],['Triple integrals','삼중적분']]],
['Vector calculus','벡터 미적분',0,'Wind, water and force as arrows.','바람, 물, 힘을 화살표로.',[['Vector fields','벡터장'],['Line integrals','선적분'],["Green's theorem","그린 정리"],['Flux, Stokes and divergence','유량, 스토크스, 발산 정리']]],
['Differential equations','미분방정식',0,'Predict the future from the rate of change.','변화율로 미래를 예측해요.',[['Separable equations and ln','변수분리와 ln',1],['First-order linear','1계 선형'],['Second-order: springs','2계: 용수철'],['Systems with eigenvalues','연립과 고유값']]],
['Final review','총정리',0,'Walk into first year ready.','준비된 1학년으로 입학해요.',[['Calculus clinic','미적분 집중 교정',1],['Mixed topics clinic','종합 교정'],['Mock final 1','모의시험 1'],['Fix every mistake','오답 모두 고치기'],['Mock final 2','모의시험 2']]]]}];
/* days whose lesson file exists in days/ */
const READY={d:Array.from({length:65},(_,i)=>i+1),u:Array.from({length:65},(_,i)=>i+1)};
/* one day by course letter and number (1 to 65) */
const dayInfo=(c,n)=>{const k=C.findIndex(q=>q.id===c),w=C[k].w[Math.floor((n-1)/5)],i=(n-1)%5;return {c,n,course:k,week:Math.floor((n-1)/5)+1,w,i,title:w[5][i]||TEST,ready:READY[c].includes(n),test:!w[5][i]}};
/* the day after this one; the last day of Calculus 12 leads into the university course */
const after=(c,n)=>n<65?[c,n+1]:c==='d'?['u',1]:null;
const before=(c,n)=>n>1?[c,n-1]:c==='u'?['d',65]:null;

/* textbook chapters that exist: book/w6.html is Calculus 12 week 6, book/u3.html university week 3. A lesson day opens its chapter at the page marked data-day="d26". */
const BOOKS=['w1','w2','w3','w4','w5','w6','w7','w8','w9','w10','w11','w12','w13','u1','u2','u3','u5','u4','u6','u7','u8','u9','u10','u11','u12','u13'];
