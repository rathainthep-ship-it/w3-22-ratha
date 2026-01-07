import { View, Text,Button,TextInput,} from 'react-native'
import React from 'react'
import {useRouter } from 'expo-router'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useState } from 'react'

export default function App() {

    const router = useRouter()
    const [side, setSide] = useState (0)
    const [area, setArea] = useState (0)
    const [value, satValue] = useState(0)

    function CalSquare() {
        var result = 4 * value
        setArea(result)
    }

return (
    <SafeAreaView>
      <Text>เส้นรอบรูปขนมเปียกปูน</Text>
      <Text> เส้นทแยง: {value} =  {area}</Text>
      <TextInput
            style={{borderWidth: 1}}
            placeholder='กรอกขนาดของเส้นแยง'
            onChangeText={(e)=> setSide(Number(e))}
      />
      <Button title='คำนวณ' onPress={()=>CalSquare()}/>
      <Button title='กลับหน้าหลัก'   onPress={() => router.navigate("/")}/>
    </SafeAreaView>
  )
}     

//4