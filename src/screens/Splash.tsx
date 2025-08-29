import { SafeAreaView, StatusBar, View } from "react-native";
import Title from "../common/Title";

function SplashScreen() {
  return(
    <SafeAreaView
      style={{
        alignItems: 'center',
        justifyContent: 'center',
        flex: 1,
        backgroundColor: 'black',
      }}
    >
      <StatusBar barStyle="light-content" />

      <View>
        <Title text="KubeChat"  />
      </View>
    </SafeAreaView>
  ) 
}

export default SplashScreen;