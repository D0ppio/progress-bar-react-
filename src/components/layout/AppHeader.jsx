import {Flex, Progress} from 'antd';
import {useProgress} from "@/context/progressContext";

export default function AppHeader() {
  const {progress} = useProgress()

  return (
    <Flex
      gap="medium"
      vertical
    >
      <Progress
        size={["100%", 20]}
        percent={progress}
        strokeColor={{
          "0%": "#ff4d4f",
          "50%": "#faad14",
          "100%": "#52c41a"
        }}
      />
    </Flex>
  )
}