import {server} from '../../env.json'
import productionBuildConfig from '../../production_build.json'
import stagingBuildConfig from '../../staging_build.json'
import localhostBuildConfig from '../../localhost_build.json'
import localFeatureList from '../../local_feature_list.json'

export const envConfig =
  server === 'production'
    ? productionBuildConfig
    : server === 'staging'
    ? stagingBuildConfig
    : localhostBuildConfig

export const featureList = localFeatureList // used only for when __DEV__ === true
