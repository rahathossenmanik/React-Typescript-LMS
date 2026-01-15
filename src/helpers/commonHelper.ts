export const SECONDS_PER_MINUTE = 60;
export const MINUTE_PER_HOUR = 60;
export const SECONDS_PER_HOUR = MINUTE_PER_HOUR * SECONDS_PER_MINUTE;
export const to1DigitDecimal = (num: number) => {
    return Math.round(num * 10) / 10;
};

export const to2DigitDecimal = (num: number) => {
    return Math.round(num * 100) / 100;
};

export const formatTimeToMinute = (seconds: number) => `${to1DigitDecimal(seconds / 60)} Min`;

export const toHhMmSsFormat = (seconds: number) => {
    const hour = Math.floor(seconds / SECONDS_PER_HOUR);
    const min = Math.floor((seconds / SECONDS_PER_MINUTE) % MINUTE_PER_HOUR);
    const sec = Math.round(seconds % SECONDS_PER_MINUTE);

    let hourSegment = '';
    if (hour > 0) {
        if (hour < 10) hourSegment = '0' + hour;
        else hourSegment = String(hour);
        hourSegment = hourSegment + ':';
    }

    let minSegment = '';
    if (min < 10) minSegment = '0' + min;
    else minSegment = String(min);

    let secSegment = '';
    if (sec < 10) secSegment = '0' + sec;
    else secSegment = String(sec);

    return `${hourSegment}${minSegment}:${secSegment}`;
};
