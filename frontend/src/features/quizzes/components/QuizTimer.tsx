import { useEffect, useRef, useState } from "react"
import { Box, Text } from "@chakra-ui/react"
import { formatClock, remainingMs } from "../timer"

interface Props {
  deadline: string
  serverTime: string
  receivedAt: number // Date.now() à la réception de la réponse du serveur
  onExpire: () => void
}

const QuizTimer = ({ deadline, serverTime, receivedAt, onExpire }: Props) => {
  const compute = () =>
    remainingMs(Date.parse(deadline), Date.parse(serverTime), receivedAt, Date.now())

  const [remaining, setRemaining] = useState(compute)
  const expired = useRef(false)

  useEffect(() => {
    const timer = setInterval(() => {
      const left = remainingMs(Date.parse(deadline), Date.parse(serverTime), receivedAt, Date.now())
      setRemaining(left)
      if (left <= 0 && !expired.current) {
        expired.current = true
        onExpire()
      }
    }, 500)
    return () => clearInterval(timer)
  }, [deadline, serverTime, receivedAt, onExpire])

  const urgent = remaining <= 60_000
  return (
    <Box
      position="sticky"
      top="16"
      zIndex="docked"
      alignSelf="end"
      borderWidth="1px"
      borderRadius="md"
      px="4"
      py="2"
      bg={urgent ? "bg.error" : "bg.subtle"}
      role="timer"
      aria-live="off"
    >
      <Text fontWeight="semibold" color={urgent ? "fg.error" : undefined}>
        Temps restant : {formatClock(remaining)}
      </Text>
    </Box>
  )
}

export default QuizTimer
