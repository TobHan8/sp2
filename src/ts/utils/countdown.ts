export function countdown(date: string, nosec: string): string {
  const countDownTo = new Date(date).getTime();
  const timeNow = new Date().getTime();
  const distance = countDownTo - timeNow;

  if (distance < 0) {
    return 'EXPIRED';
  }

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor(
    (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60),
  );
  const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((distance % (1000 * 60)) / 1000);

  if (nosec === 'nosec') {
    return `D:${days} H:${hours} M:${minutes}`;
  } else {
    return `D:${days} H:${hours} M:${minutes} S:${seconds}`;
  }
}
