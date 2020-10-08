import React from 'react'
import {Modal, StyleSheet, View} from 'react-native'
import DGText from '../DGText'
import DoneIcon from 'assets/svgs/done-icon.svg'
import ActionButton from './ActionButton'

type Props = {
  visible: boolean
  onConfirm: () => void
  title: string
  description: string
  confirmTitle?: string
}
function ConfirmModal(props: Props) {
  const {visible, onConfirm, title, description, confirmTitle} = props
  return (
    <Modal visible={visible} animationType="fade" transparent={true}>
      <View style={styles.darkWrapper}>
        <View style={styles.mainContent}>
          <DoneIcon width={80} height={82} />
          <DGText style={styles.title}>{title}</DGText>
          <DGText style={{textAlign: 'center'}}>{description}</DGText>
          <View style={{flexDirection: 'row'}}>
            <ActionButton
              containerStyle={{width: '100%', marginTop: 20}}
              onPress={onConfirm}
              type="solid"
              title={confirmTitle || 'Confirm'}
            />
          </View>
        </View>
      </View>
    </Modal>
  )
}

export default ConfirmModal

const styles = StyleSheet.create({
  darkWrapper: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)'
  },
  mainContent: {
    backgroundColor: '#FFF',
    top: '30%',
    alignItems: 'center',
    width: '60%',
    padding: 20,
    borderRadius: 10
  },
  title: {fontSize: 28, fontWeight: 'bold', marginVertical: 7}
})
