import { useState } from "react"
import { Switch } from "@chakra-ui/react"
import { readDataSaver, writeDataSaver } from "./dataSaver"

const DataSaverToggle = () => {
  const [on, setOn] = useState(readDataSaver)
  return (
    <Switch.Root
      size="sm"
      checked={on}
      onCheckedChange={(e) => {
        setOn(e.checked)
        writeDataSaver(e.checked)
      }}
    >
      <Switch.HiddenInput />
      <Switch.Control />
      <Switch.Label>Économie de données (vidéos non chargées d'office)</Switch.Label>
    </Switch.Root>
  )
}

export default DataSaverToggle
