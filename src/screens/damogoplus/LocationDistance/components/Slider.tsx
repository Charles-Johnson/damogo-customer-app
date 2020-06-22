import React from 'react'
import CustomSlider from 'src/components/DamogoSlider/CustomSlider'
const labels = ['500m', '1km', '3km', '5km', '10km']

const DistanceSlider = () => {
  return (
    <CustomSlider
      min={0}
      max={4}
      LRpadding={70}
      single={true}
      labels={labels}
    />
  )
}
export default DistanceSlider
