import { icons } from "@/constants/icon"
import { images } from "@/constants/images"
import { Tabs } from "expo-router"
import { Image, ImageBackground, StyleSheet, Text, View } from "react-native"

const TabIcon = ({ focused, icon, title }: any) => {
  if (focused) {
    return (
      <ImageBackground
        source={images.highlight}
        style={style.btnHome}

      >
        <Image source={icon}
          style={style.iconUnfocused}
        />
        <Text style={style.textFocused}>{title}</Text>

      </ImageBackground>
    )
  } else {
    return (
      <View
        style={{ alignItems: 'center', justifyContent: 'center' }}>
        <Image
          source={icon}
          style={style.iconUnfocused} />
      </View>
    )
  }
}

export default function _layout() {
  return (
    <Tabs
      screenOptions={{
        tabBarShowLabel: false,
        tabBarItemStyle: {
          width: "100%",
          height: "100%",
          justifyContent: "center"
          , alignItems: "center"
        },
        tabBarStyle: {
          backgroundColor: "#0f0d23",
          borderRadius: 50,
          overflow: "hidden",
          marginHorizontal: 20,
          marginBottom: 30,
          borderWidth: 1,
          position: "absolute"

        }
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          headerShown: false,
          tabBarIcon: ({ focused }) => (
            <TabIcon
              icon={icons.home}
              title="Home"
              focused={focused} />
          )
        }}
      />
      <Tabs.Screen
        name="Search"
        options={{
          title: "Search",
          headerShown: false,
          tabBarIcon: ({ focused }) => (
            <TabIcon
              icon={icons.search}
              title="Search"
              focused={focused} />
          )
        }}
      />  <Tabs.Screen
        name="Saved"
        options={{
          title: "Saved",
          headerShown: false,
          tabBarIcon: ({ focused }) => (
            <TabIcon
              icon={icons.save}
              title="Saved"
              focused={focused} />
          )
        }}
      />  <Tabs.Screen
        name="Profile"
        options={{
          title: "Profile",
          headerShown: false,
          tabBarIcon: ({ focused }) => (
            <TabIcon
              icon={icons.person}
              title="Profile"
              focused={focused} />
          )
        }}
      />
    </Tabs>
  )
}
const style = StyleSheet.create({
  btnHome: {
    flexDirection: 'row',
    flex: 1,
    minWidth: 100,
    minHeight: 84,
    justifyContent: "center",
    marginTop: 16,
    alignItems: "center",
    overflow: "hidden",
    width: '100%',
    borderRadius: 9999,

  },
  iconUnfocused: {
    width: 24,
    height: 24,
    tintColor: '#6c757d',  // màu xám
  },
  textFocused: {
    color: '#ffffff',      // chữ sáng
    fontSize: 14,
    lineHeight: 24,
    fontWeight: '600',
    marginLeft: 8,
  },
  textUnfocused: {
    color: '#6c757d',      // chữ xám
    fontSize: 14,
    lineHeight: 24,
    fontWeight: '600',
    marginLeft: 8,
  },

})