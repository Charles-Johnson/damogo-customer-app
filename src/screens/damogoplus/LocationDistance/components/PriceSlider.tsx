import React from 'react'
import CustomSlider from 'src/components/DamogoSlider/CustomSlider'
const labels = ['Rp0', 'Rp100 rb', 'Rp500 rb', 'Rp10 jt', 'Rp 100 jt']

const PriceSlider = () => {
  return (
    <CustomSlider
      title="Harga"
      min={0}
      max={4}
      LRpadding={70}
      single={false}
      labels={labels}
    />
  )
}
export default PriceSlider
