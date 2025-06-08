export const useTimeAgo = (dateString: string) => {
  const now = new Date()
  const date = new Date(dateString)
  const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000)

  if (diffInSeconds < 10) {
    return 'zojuist'
  }

  if (diffInSeconds < 60) {
    return `${diffInSeconds} ${diffInSeconds === 1 ? 'seconde' : 'seconden'} geleden`
  }

  const minutes = Math.floor(diffInSeconds / 60)
  if (minutes < 60) {
    return `${minutes} ${minutes === 1 ? 'minuut' : 'minuten'} geleden`
  }

  const hours = Math.floor(minutes / 60)
  if (hours < 24) {
    return `${hours} uur geleden`
  }

  const days = Math.floor(hours / 24)
  return `${days} ${days === 1 ? 'dag' : 'dagen'} geleden`
}
