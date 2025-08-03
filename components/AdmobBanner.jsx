import {
  BannerAd,
  BannerAdSize,
  TestIds,
} from "react-native-google-mobile-ads";
import React from "react";
import { admobConfig } from "../app/services/adMobConfig";
import { useStateValue } from "../StateProvider";
import { View } from "react-native";

const AdmobBanner = (props) => {
  const [{ ios }] = useStateValue();

  return (
    <View style = {{marginVertical : 5 , alignSelf : 'center' , width : '100%' , alignItems : 'center'}}>
    <BannerAd
      unitId={
        __DEV__ ? TestIds.BANNER : admobConfig.admobBannerId.android
      }
      size={props.rectangleSize ? BannerAdSize.MEDIUM_RECTANGLE : BannerAdSize.LARGE_BANNER}
      requestOptions={{
        requestNonPersonalizedAdsOnly: true,
      }}
      onAdFailedToLoad={(err) => [props.onLoadAdsFailed() , console.log(err)]}
    />
    </View>
  );
};

export default AdmobBanner;
