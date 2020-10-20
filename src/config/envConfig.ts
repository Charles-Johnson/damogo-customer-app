import productionBuildConfig from '../../production_build.json'
import stagingBuildConfig from '../../staging_build.json'
import localhostBuildConfig from '../../localhost_build.json'
import localFeatureList from '../../local_feature_list.json'

export const envConfigProduction = productionBuildConfig
export const envConfigStaging = stagingBuildConfig
export const envConfigLocal = localhostBuildConfig

export const featureList = localFeatureList // used only for when __DEV__ === true
