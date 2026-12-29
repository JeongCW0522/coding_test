function solution(schedules, timelogs, startday) {
    var answer = schedules.length;

    for (let i = 0; i < schedules.length; i++) {
        const hour = Math.floor(schedules[i] / 100);
        const minute = schedules[i] % 100;

        const limit = minute + 10 >= 60
            ? (hour + 1) * 100 + (minute + 10 - 60)
            : hour * 100 + minute + 10;

        for (let j = 0; j < 7; j++) {
            const day = (startday + j - 1) % 7 + 1;

            // 토요일(6), 일요일(7)은 제외
            if (day === 6 || day === 7) continue;

            if (timelogs[i][j] > limit) {
                answer--;
                break;
            }
        }
    }

    return answer;
}