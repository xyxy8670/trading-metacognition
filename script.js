// DOM이 완전히 로드된 후 실행
document.addEventListener('DOMContentLoaded', function() {
    console.log('Script loaded');

    const form = document.getElementById('survey-form');

    if (!form) {
        console.error('Form not found!');
        return;
    }

    form.addEventListener('submit', function(e) {
        e.preventDefault();
        console.log('Form submitted');

        // 점수 계산
        let totalScore = 0;
        let answeredCount = 0;

        for (let i = 1; i <= 20; i++) {
            const answer = document.querySelector(`input[name="q${i}"]:checked`);
            if (answer) {
                totalScore += parseInt(answer.value);
                answeredCount++;
            }
        }

        console.log('Total score:', totalScore);
        console.log('Answered questions:', answeredCount);

        // 모든 질문에 답했는지 확인
        if (answeredCount < 20) {
            // 답변하지 않은 질문 찾기
            const unansweredQuestions = [];
            for (let i = 1; i <= 20; i++) {
                const answer = document.querySelector(`input[name="q${i}"]:checked`);
                if (!answer) {
                    unansweredQuestions.push(i);
                }
            }

            // 카테고리별 질문 매핑
            const questionMap = {
                1: '1. 지지와 저항 - 1번',
                2: '1. 지지와 저항 - 2번',
                3: '1. 지지와 저항 - 3번',
                4: '1. 지지와 저항 - 4번',
                5: '2. 분할매수 & 분할매도 - 1번',
                6: '2. 분할매수 & 분할매도 - 2번',
                7: '2. 분할매수 & 분할매도 - 3번',
                8: '2. 분할매수 & 분할매도 - 4번',
                9: '2. 분할매수 & 분할매도 - 5번',
                10: '2. 분할매수 & 분할매도 - 6번',
                11: '3. 손익비 - 1번',
                12: '3. 손익비 - 2번',
                13: '3. 손익비 - 3번',
                14: '4. 비중 관리 - 1번',
                15: '4. 비중 관리 - 2번',
                16: '5. 계좌 관리 - 1번',
                17: '5. 계좌 관리 - 2번',
                18: '5. 계좌 관리 - 3번',
                19: '6. 현금 - 1번',
                20: '6. 현금 - 2번'
            };

            const unansweredList = unansweredQuestions.map(q => questionMap[q]).join('\n');
            alert('다음 질문에 답변해주세요:\n\n' + unansweredList);

            // 첫 번째 미답변 질문으로 스크롤
            const firstUnanswered = document.querySelector(`input[name="q${unansweredQuestions[0]}"]`);
            if (firstUnanswered) {
                firstUnanswered.closest('.question').scrollIntoView({ behavior: 'smooth', block: 'center' });
            }

            return;
        }

        // 결과 데이터
        const resultData = {
            90: {
                emoji: '🏆',
                grade: '매매 메타인지 우수',
                description: '체계적이고 일관된 매매 습관을 가지고 있습니다.',
                gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                rarity: 'LEGENDARY'
            },
            70: {
                emoji: '✅',
                grade: '양호',
                description: '일부 항목 보완 필요',
                gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
                rarity: 'RARE'
            },
            50: {
                emoji: '⚠️',
                grade: '보통',
                description: '감정 통제 및 리스크 관리 점검 필요',
                gradient: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
                rarity: 'UNCOMMON'
            },
            0: {
                emoji: '🔴',
                grade: '개선 필요',
                description: '체계적 점검 및 훈련 권장',
                gradient: 'linear-gradient(135deg, #ff6b6b 0%, #ee5a6f 100%)',
                rarity: 'COMMON'
            }
        };

        // 점수 구간에 따른 결과 선택
        let result;
        if (totalScore >= 90) {
            result = resultData[90];
        } else if (totalScore >= 70) {
            result = resultData[70];
        } else if (totalScore >= 50) {
            result = resultData[50];
        } else {
            result = resultData[0];
        }

        console.log('Result:', result);

        // 결과 표시
        const resultElement = document.getElementById('result');
        document.getElementById('result-emoji').textContent = result.emoji;
        document.getElementById('score').textContent = totalScore;
        document.getElementById('result-grade').textContent = result.grade;
        document.getElementById('result-description').textContent = result.description;

        // 카드 배경색 변경
        resultElement.style.background = result.gradient;

        // 폼 숨기고 결과 보여주기
        document.getElementById('survey-form').style.display = 'none';
        resultElement.classList.remove('hidden');

        console.log('Result displayed');

        // 상단으로 스크롤
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
});
