import React from 'react'
import Svg, {ClipPath, Path, G, Rect, Text as SVGText} from 'react-native-svg'
import Styles from 'src/config/Styles'

export const offerNumberLabel = (numberOffers: number, fillColor: string) => {
  return (
    <Svg width="35" height="35" viewBox="0 0 47 43.678">
      <ClipPath id="clip-path">
        <Path
          id="Path_6"
          data-name="Path 6"
          d="M26.482-26H14.433c-3.327,0-7.2,1.72-8.645,3.841L.547-14.478c-1.447,2.121.077,3.841,3.4,3.841H16L19.4-6.8,29.886-22.159C31.333-24.28,29.809-26,26.482-26Z"
          transform="translate(0 26)"
          fill={fillColor}
          clip-rule="evenodd"
        />
      </ClipPath>
      <ClipPath id="clip-path-2">
        <Path
          id="Path_3"
          data-name="Path 3"
          d="M191.11,286H173.037A9.063,9.063,0,0,0,164,295.037h0V313.11a9.063,9.063,0,0,0,9.037,9.037H191.11l9.037,7.531V295.037A9.063,9.063,0,0,0,191.11,286Z"
          transform="translate(-164 -286)"
          fill={fillColor}
        />
      </ClipPath>
      <G
        id="shadow"
        transform="translate(16.567 24.098)"
        opacity="0.23"
        clipPath="url(#clip-path)">
        <Rect
          id="Rectangle_5"
          data-name="Rectangle 5"
          width="33.135"
          height="21.086"
          transform="translate(-2.259 1.506)"
        />
      </G>
      <G
        id="mark-2"
        data-name="mark"
        transform="translate(0 0)"
        clipPath="url(#clip-path-2)">
        <Rect
          id="Rectangle_4"
          data-name="Rectangle 4"
          width="39.912"
          height="49.702"
          transform="translate(-1.506 -2.259)"
          fill={fillColor}
        />
      </G>
      <SVGText
        textAnchor="middle"
        x="18"
        y="24"
        fill={Styles.colors.bgCreamyWhite}
        fontSize="18"
        fontFamily={Styles.fonts.mainFontRegular}>
        {numberOffers}
      </SVGText>
    </Svg>
  )
}

export const emptyRiceBowl = (size: number = 20) => (
  <Svg width={size} height={size} viewBox="0 0 151.842 143.115">
    <G id="Group_5" data-name="Group 5" transform="translate(-546.005 -49.217)">
      <G id="Group_4" data-name="Group 4" transform="translate(-5)">
        <Path
          id="Path_1"
          data-name="Path 1"
          d="M301.009,701.985c2.052-21.836,14.709-36.445,33.312-45.965,28.845-14.761,58.234-14.553,86.653.944,21.742,11.856,33.517,30.251,31.688,56.028-.875,12.342-2.109,24.516-6.842,36.126-6.676,16.376-18.179,27.866-34.867,33.463-22.8,7.647-45.845,7.51-68.691-.076-11.718-3.89-23.534-11.777-30.018-22.338-8.566-15.085-8.856-18.569-10.191-25.939C301.246,729.769,300.968,728.485,301.009,701.985Z"
          transform="translate(250 -595.924)"
          fill="#fff"
        />
      </G>
      <G id="Group_1" data-name="Group 1" transform="translate(415 -595.924)">
        <Path
          id="Path_1-2"
          data-name="Path 1"
          d="M301.009,701.985c2.052-21.836,14.709-36.445,33.312-45.965,28.845-14.761,58.234-14.553,86.653.944,21.742,11.856,33.517,30.251,31.688,56.028-.875,12.342-2.109,24.516-6.842,36.126-6.676,16.376-18.179,27.866-34.867,33.463-22.8,7.647-45.845,7.51-68.691-.076-11.718-3.89-23.534-11.777-30.018-22.338-8.566-15.085-8.856-18.569-10.191-25.939C301.246,729.769,300.968,728.485,301.009,701.985Zm77.257,22.708c2.568-.136,6.76-.091,10.875-.626,13-1.689,25.643-4.578,35.867-13.539,8.865-7.77,9.064-17.319.724-25.538a14.391,14.391,0,0,1-4.013-5.569c-2.4-7.013-7.439-10.878-14.8-11.407a7.656,7.656,0,0,1-5.539-2.658c-7.188-7.654-17.114-8.08-24.771-.933-2.155,2.011-3.523,1.91-5.986.65-5.733-2.932-11.664-2.776-17.044.967A11.118,11.118,0,0,1,346.206,668a16.277,16.277,0,0,0-16.958,12.594,19.925,19.925,0,0,1-4.006,7.316c-4.7,6-4.756,12.132-.493,18.433a27.172,27.172,0,0,0,8.771,8C346.81,722.323,361.481,724.592,378.266,724.693Z"
          transform="translate(-170)"
          fill="#817d7d"
        />
      </G>
    </G>
  </Svg>
)
