import React from 'react'
import {View} from 'react-native'
import DGText from '../DGText'
import DoneIcon from 'assets/svgs/done-icon.svg'

function ConfirmModal() {
  return (
    <View>
      <DoneIcon />
      <DGText>Selesai</DGText>
      <DGText>Makanan anda sudah tayang di DamoGO </DGText>
    </View>
  )
}

export default ConfirmModal
