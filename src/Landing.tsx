import React, { useState, useEffect, useRef, useMemo } from 'react';
import { View, Text, TextInput, StyleSheet, ScrollView, Pressable, Image, Platform, Switch, Modal, ActivityIndicator, KeyboardAvoidingView, useWindowDimensions } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import Ionicons from '@expo/vector-icons/Ionicons';
import { vehicles, categories } from './catalog.cjs';
import { art } from './art';
import Garage from './Garage';
import type { Palette } from './theme';
import { toggle, BuilderProfile } from './progress.cjs';
const activities = [{
  name: 'Learn',
  title: 'Meet the vehicles',
  description: 'Discover what makes each buddy special.',
  icon: 'compass-outline'
}, {
  name: 'Adventure',
  title: 'Words & matching adventure',
  description: 'Learn new words and match vehicle pictures, one level at a time.',
  icon: 'map-outline'
}, {
  name: 'Build',
  title: 'Make something',
  description: 'Create a vehicle with your own hands.',
  icon: 'hammer-outline'
}, {
  name: 'Parts',
  title: 'Look a little closer',
  description: 'Find out how every little part works.',
  icon: 'construct-outline'
}] as const;
const badges = [{
  icon: 'planet-outline',
  name: 'Space explorer'
}, {
  icon: 'leaf-outline',
  name: 'Nature explorer'
}, {
  icon: 'flash-outline',
  name: 'Super explorer'
}, {
  icon: 'sunny-outline',
  name: 'Sunny explorer'
}] as const;
function Landing({
  profile,
  draft,
  muted,
  onQuietChange,
  onStart,
  onOpenVehicle,
  palette: C,
  dark,
  onOpenSettings
}: {
  palette: Palette;
  dark: boolean;
  onOpenSettings: () => void;
  profile?: BuilderProfile;
  draft?: BuilderProfile;
  muted: boolean;
  onQuietChange: (value: boolean) => void;
  onStart: (profile: BuilderProfile) => void;
  onOpenVehicle: (key: string, draft: BuilderProfile) => void;
}) {
  const s = useMemo(() => createStyles(C), [C]);
  const initial = draft ?? profile;
  const [nickname, setNickname] = useState(initial?.nickname ?? ''),
    [interests, setInterests] = useState(initial?.interests ?? []),
    [badge, setBadge] = useState(initial?.badge ?? 'sunny-outline'),
    [activity, setActivity] = useState(initial?.activity ?? 'Learn');
  const openVehicle = (key:string) => onOpenVehicle(key,{nickname,interests,badge,activity});
  const {
      width
    } = useWindowDimensions(),
    wide = width >= 760;
  const start = () => onStart({
    nickname: nickname.trim() || 'Little Explorer',
    interests,
    badge,
    activity
  });
  return <SafeAreaView style={s.root} edges={['top', 'left', 'right']}><StatusBar style={dark ? 'light' : 'dark'} /><KeyboardAvoidingView style={{
      flex: 1
    }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}><ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={s.container}><View style={s.header}><View style={s.logo}><Ionicons name="cube" size={26} color={C.orange} /></View><View style={{
            flex: 1
          }}><Text style={s.brand}>{"vehicle "}<Text style={{
                color: C.orange
              }}>{"buddies"}</Text></Text><Text style={s.micro}>{"ON THE ROAD, ON SITE & ON THE WATER"}</Text></View><View style={s.ageBadge}><Ionicons name="heart-outline" size={16} color={C.teal} /><Text style={s.badgeText}>{"Made for you"}</Text></View><Pressable accessibilityRole="button" accessibilityLabel="Comfort settings" onPress={onOpenSettings} style={{
            minWidth: 44,
            minHeight: 44,
            alignItems: 'center',
            justifyContent: 'center'
          }}><Ionicons name="options-outline" size={23} color={C.ink} /></Pressable></View><Garage palette={C} onOpenVehicle={openVehicle}/><View style={[s.hero, wide && {
          flexDirection: 'row',
          padding: 36
        }]}><View style={{
            flex: 1,
            gap: 13
          }}><Text style={s.eyebrow}>{profile ? 'WELCOME BACK TO YOUR VEHICLE WORLD' : 'HELLO, LITTLE BUILDER!'}</Text><Text accessibilityRole="header" style={[s.heroTitle, wide && {
              fontSize: 46,
              lineHeight: 56
            }]}>{profile ? `Ready for another\nadventure, ${profile.nickname}?` : 'So many vehicles.\nSo much to discover.'}</Text><Text style={s.body}>{"Explore cars, emergency helpers, construction machines, motorcycles, and boats. Let\u2019s make this adventure yours."}</Text><View style={s.heroTags}><Text style={s.tag}>{"No timers"}</Text><Text style={s.tag}>{"Your own pace"}</Text><Text style={s.tag}>{"Lots to discover"}</Text></View></View><View style={[s.artScene, wide && {
            width: '43%',
            height: 245,
            marginTop: 0
          }]}><View style={s.sceneCircle} /><Image accessibilityLabel="A friendly blue car" source={art.car} resizeMode="contain" style={s.heroTruck} /><View style={s.smallBuddy}><Image source={art.sailboat} resizeMode="contain" style={{
                width: 100,
                height: 73
              }} /></View><View style={s.sceneLabel}><Ionicons name="sparkles-outline" size={16} color={C.subheading} /><Text style={s.sceneText}>{"Your crew is waiting!"}</Text></View></View></View><View style={s.heroTags}>{categories.map(c => <View style={{
            flexDirection: 'row',
            alignItems: 'center',
            gap: 7,
            backgroundColor: C.card,
            borderRadius: 20,
            padding: 11
          }} key={c.id}><Ionicons name={c.icon} size={17} color={C.teal} /><Text style={s.small}>{c.label}</Text></View>)}</View><View style={s.trail}><View style={s.trailDot}><Text style={s.trailNumber}>{"1"}</Text></View><Text style={s.trailText}>{"A little about you"}</Text><View style={s.trailLine} /><Text style={s.trailText}>{"Then, let\u2019s explore \u2192"}</Text></View><View style={[s.columns, wide && {
          flexDirection: 'row',
          alignItems: 'flex-start'
        }]}><View style={[s.card, wide && {
            flex: 0.85
          }]}><Text style={s.eyebrow}>{"YOUR EXPLORER BADGE"}</Text><Text accessibilityRole="header" style={s.h2}>{"What should we call you?"}</Text><Text style={s.body}>{"A fun nickname is perfect. You can leave this blank, too."}</Text><Text style={s.label}>{"Explorer nickname "}<Text style={s.optional}>{"(optional)"}</Text></Text><TextInput accessibilityLabel="Explorer nickname, optional" value={nickname} onChangeText={setNickname} maxLength={24} placeholder="e.g. Captain Zoom" placeholderTextColor={C.placeholder} autoComplete="off" autoCorrect={false} returnKeyType="done" style={s.input} /><Text style={s.label}>{"Pick your badge"}</Text><View style={s.badges}>{badges.map(b => <Pressable accessibilityRole="radio" accessibilityLabel={b.name} accessibilityState={{
                checked: badge === b.icon
              }} aria-checked={badge === b.icon} onPress={() => setBadge(b.icon)} style={[s.badgeChoice, badge === b.icon && s.selected]} key={b.icon}><Ionicons name={b.icon} size={28} color={badge === b.icon ? C.subheading : C.muted} />{badge === b.icon && <View style={s.check}><Ionicons name="checkmark" size={11} color={C.onAction} /></View>}</Pressable>)}</View><View style={s.badgePreview}><Ionicons name={badge as React.ComponentProps<typeof Ionicons>['name']} size={22} color={C.teal} /><Text style={s.previewText}>{nickname.trim() || 'Little Explorer'}{"\u2019s adventure"}</Text></View><View style={s.quietRow}><View style={{
                flex: 1
              }}><Text style={s.label}>{"A quieter adventure"}</Text><Text style={s.small}>{"Keep spoken audio off."}</Text></View><Switch accessibilityLabel="Quiet mode" value={muted} onValueChange={onQuietChange} trackColor={{
                true: C.teal,
                false: C.line
              }} /></View></View><View style={[s.card, wide && {
            flex: 1.3
          }]}><View style={s.sectionHead}><View style={{
                flex: 1
              }}><Text style={s.eyebrow}>{"THE VEHICLE CATALOG"}</Text><Text accessibilityRole="header" style={s.h2}>{"All vehicles"}</Text></View><View style={s.count}><Text style={s.countText}>{interests.length}{" picked"}</Text></View></View><Text style={s.body}>{"Open any vehicle to learn more, or tap its heart to pick it for your profile."}</Text><View style={s.vehicleGrid}>{vehicles.map(v => {
                const selected = interests.includes(v.art);
                return <View style={[s.vehicle,{width:width<380?'47%':'31%'},selected&&s.selected]} key={v.art}>
                  <Pressable accessibilityRole="button" accessibilityLabel={`Explore ${v.name}`} onPress={()=>openVehicle(v.art)} style={s.vehicleLink}>
                    <Image source={art[v.art]} accessible={false} resizeMode="contain" style={s.vehicleArt}/>
                    <Text style={s.vehicleName}>{v.name}</Text>
                  </Pressable>
                  <Pressable accessibilityRole="checkbox" accessibilityState={{checked:selected}} aria-checked={selected} accessibilityLabel={`Interested in ${v.name}`} onPress={()=>setInterests(toggle(interests,v.art))} style={s.vehicleCheck}>
                    <Ionicons name={selected?'heart':'heart-outline'} size={21} color={selected?C.orange:C.soft}/>
                  </Pressable>
                </View>;
              })}</View><View accessibilityLiveRegion="polite" style={s.interestHint}><Ionicons name="heart-outline" size={18} color={C.teal} /><Text style={s.small}>{interests.length ? `${interests.length} ${interests.length === 1 ? 'buddy is' : 'buddies are'} ready to join your favorites.` : 'Every buddy has something wonderful to teach you.'}</Text></View></View></View><View style={s.sectionHead}><View><Text style={s.eyebrow}>{"YOUR FIRST LITTLE ADVENTURE"}</Text><Text accessibilityRole="header" style={s.h2}>{"What sounds fun today?"}</Text></View></View><View style={s.activities}>{activities.map(a => <Pressable accessibilityRole="radio" accessibilityState={{
            checked: activity === a.name
          }} aria-checked={activity === a.name} onPress={() => setActivity(a.name)} style={[s.activity, {
            width: wide ? '23.5%' : '48%'
          }, activity === a.name && s.activitySelected]} key={a.name}><View style={s.activityIcon}><Ionicons name={a.icon} size={25} color={activity === a.name ? C.teal : C.muted} /></View><Text style={s.activityTitle}>{a.title}</Text><Text style={s.small}>{a.description}</Text><View style={[s.radio, activity === a.name && {
              borderColor: C.teal
            }]}>{activity === a.name && <View style={s.radioDot} />}</View></Pressable>)}</View><View style={[s.startPanel, wide && {
          flexDirection: 'row'
        }]}><View style={{
            flex: 1
          }}><Text style={s.h2}>{"All set, "}{nickname.trim() || 'little explorer'}{"?"}</Text><Text style={s.body}>{"There\u2019s no right way to start. Just bring your curiosity."}</Text></View><Pressable accessibilityRole="button" onPress={start} style={({
            pressed
          }) => [s.startButton, wide && {
            width: 240
          }, pressed && {
            opacity: 0.8
          }]}><Text style={s.startText}>{profile ? 'Let’s keep exploring' : 'Let’s explore'}</Text><Ionicons name="arrow-forward" size={22} color={C.onAction} /></Pressable></View><Pressable accessibilityRole="button" onPress={() => onStart({
          nickname: profile?.nickname || 'Little Explorer',
          badge: profile?.badge || 'sunny-outline',
          interests: profile?.interests || [],
          activity: 'Learn'
        })} style={s.skip}><Text style={s.skipText}>{"Just looking? Jump straight in \u2192"}</Text></Pressable><Text style={s.footer}>{"You can change your choices anytime. Saved on this device."}</Text></ScrollView></KeyboardAvoidingView></SafeAreaView>;
}
const font = Platform.select({
  web: '"Comic Sans MS", "Chalkboard SE", "Segoe UI", system-ui',
  ios: 'Chalkboard SE',
  android: 'sans-serif-medium'
});
function createStyles(C: Palette) {
  return StyleSheet.create({
    root: {
      flex: 1,
      backgroundColor: C.cream
    },
    container: {
      width: '100%',
      maxWidth: 1080,
      alignSelf: 'center',
      paddingHorizontal: 20,
      paddingBottom: 28,
      gap: 22
    },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 12,
      paddingVertical: 20
    },
    logo: {
      backgroundColor: C.pale,
      width: 46,
      height: 46,
      borderRadius: 15,
      alignItems: 'center',
      justifyContent: 'center'
    },
    brand: {
      fontFamily: font,
      fontSize: 20,
      fontWeight: '900',
      color: C.ink,
      letterSpacing: -0.6
    },
    micro: {
      fontSize: 8,
      color: C.muted,
      letterSpacing: 1,
      marginTop: 5
    },
    ageBadge: {
      flexDirection: 'row',
      gap: 6,
      alignItems: 'center'
    },
    badgeText: {
      fontSize: 11,
      color: C.teal,
      maxWidth: 45
    },
    hero: {
      backgroundColor: C.hero,
      borderWidth: 1,
      borderColor: C.line,
      borderRadius: 28,
      padding: 24,
      overflow: 'hidden'
    },
    eyebrow: {
      fontSize: 10,
      fontWeight: '800',
      letterSpacing: 1.6,
      color: C.subheading,
      marginBottom: 7
    },
    heroTitle: {
      fontFamily: font,
      fontSize: 35,
      lineHeight: 44,
      fontWeight: '900',
      color: C.ink,
      letterSpacing: -1
    },
    body: {
      fontFamily: font,
      fontSize: 15,
      lineHeight: 24,
      color: C.soft
    },
    heroTags: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 7,
      marginTop: 4
    },
    tag: {
      fontFamily: font,
      fontSize: 11,
      color: C.tag,
      backgroundColor: C.card,
      borderRadius: 20,
      paddingHorizontal: 11,
      paddingVertical: 8
    },
    artScene: {
      height: 210,
      width: '100%',
      marginTop: 22,
      alignItems: 'center',
      justifyContent: 'center'
    },
    sceneCircle: {
      position: 'absolute',
      width: 190,
      height: 190,
      borderRadius: 95,
      backgroundColor: C.scene
    },
    heroTruck: {
      width: '82%',
      height: '82%',
      borderRadius: 22,
      backgroundColor: 'transparent',
      transform: [{
        rotate: '-3deg'
      }]
    },
    smallBuddy: {
      position: 'absolute',
      right: 0,
      bottom: 0,
      padding: 6,
      backgroundColor: C.card,
      borderRadius: 17,
      borderWidth: 1,
      borderColor: C.line,
      transform: [{
        rotate: '5deg'
      }]
    },
    sceneLabel: {
      position: 'absolute',
      top: 0,
      left: 0,
      flexDirection: 'row',
      alignItems: 'center',
      gap: 7,
      backgroundColor: C.pale,
      padding: 10,
      borderRadius: 20
    },
    sceneText: {
      fontFamily: font,
      fontWeight: '700',
      fontSize: 11,
      color: C.subheading
    },
    trail: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 9
    },
    trailDot: {
      width: 26,
      height: 26,
      borderRadius: 13,
      backgroundColor: C.teal,
      alignItems: 'center',
      justifyContent: 'center'
    },
    trailNumber: {
      fontWeight: '800',
      color: C.onAction,
      fontSize: 12
    },
    trailText: {
      fontFamily: font,
      fontSize: 11,
      color: C.soft
    },
    trailLine: {
      flex: 1,
      height: 1,
      backgroundColor: C.line
    },
    columns: {
      gap: 20
    },
    card: {
      backgroundColor: C.card,
      padding: 22,
      borderWidth: 1,
      borderColor: C.line,
      borderRadius: 23,
      gap: 8
    },
    h2: {
      fontFamily: font,
      fontWeight: '800',
      fontSize: 21,
      lineHeight: 29,
      color: C.ink,
      marginBottom: 3
    },
    label: {
      fontFamily: font,
      fontSize: 14,
      fontWeight: '700',
      color: C.ink,
      marginTop: 12,
      marginBottom: 5
    },
    optional: {
      fontWeight: '400',
      color: C.muted,
      fontSize: 12
    },
    input: {
      fontFamily: font,
      fontSize: 16,
      color: C.ink,
      minHeight: 54,
      borderWidth: 1.5,
      borderColor: C.line,
      borderRadius: 14,
      paddingHorizontal: 15,
      backgroundColor: C.input
    },
    badges: {
      flexDirection: 'row',
      gap: 12,
      marginTop: 3
    },
    badgeChoice: {
      flex: 1,
      minHeight: 60,
      borderWidth: 1.5,
      borderColor: C.line,
      borderRadius: 17,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: C.input
    },
    selected: {
      borderColor: C.orange,
      backgroundColor: C.selection
    },
    check: {
      position: 'absolute',
      right: -4,
      top: -4,
      width: 19,
      height: 19,
      borderRadius: 10,
      backgroundColor: C.action,
      alignItems: 'center',
      justifyContent: 'center'
    },
    badgePreview: {
      backgroundColor: C.preview,
      padding: 14,
      borderRadius: 14,
      flexDirection: 'row',
      alignItems: 'center',
      gap: 9,
      marginTop: 10
    },
    previewText: {
      fontFamily: font,
      fontSize: 14,
      color: C.teal,
      fontWeight: '700',
      flex: 1
    },
    quietRow: {
      flexDirection: 'row',
      gap: 10,
      alignItems: 'center',
      borderTopWidth: 1,
      borderColor: C.divider,
      marginTop: 8
    },
    small: {
      fontFamily: font,
      fontSize: 12,
      lineHeight: 19,
      color: C.muted
    },
    sectionHead: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      gap: 8
    },
    count: {
      backgroundColor: C.preview,
      paddingHorizontal: 10,
      paddingVertical: 8,
      borderRadius: 20
    },
    countText: {
      fontSize: 11,
      color: C.teal,
      fontWeight: '700'
    },
    vehicleGrid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: 'space-between',
      rowGap: 12,
      marginTop: 12
    },
    vehicle: {
      backgroundColor: C.card,
      minHeight: 127,
      borderRadius: 17,
      borderWidth: 1.5,
      borderColor: C.line,
      padding: 9,
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8
    },
    vehicleArt: {
      width: '100%',
      height: 75
    },
    vehicleName: {
      fontFamily: font,
      fontSize: 12,
      fontWeight: '700',
      color: C.ink,
      textAlign: 'center',
      lineHeight: 17
    },
    vehicleLink: {
      width:'100%',
      alignItems:'center',
      gap:4,
    },
    vehicleCheck: {
      alignSelf:'center',
      width:44,
      height:44,
      justifyContent:'center',
      alignItems:'center',
    },
    interestHint: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
      marginTop: 9,
      paddingRight: 14
    },
    activities: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: 'space-between',
      rowGap: 12
    },
    activity: {
      padding: 18,
      paddingBottom: 38,
      minHeight: 177,
      borderWidth: 1.5,
      borderColor: C.line,
      borderRadius: 20,
      backgroundColor: C.card,
      gap: 8
    },
    activitySelected: {
      borderColor: C.teal,
      backgroundColor: C.choice
    },
    activityIcon: {
      width: 43,
      height: 43,
      borderRadius: 14,
      backgroundColor: C.cream,
      alignItems: 'center',
      justifyContent: 'center'
    },
    activityTitle: {
      fontFamily: font,
      fontSize: 15,
      lineHeight: 22,
      fontWeight: '800',
      color: C.ink
    },
    radio: {
      position: 'absolute',
      right: 14,
      bottom: 14,
      width: 19,
      height: 19,
      borderRadius: 10,
      borderWidth: 1.5,
      borderColor: C.radio,
      alignItems: 'center',
      justifyContent: 'center'
    },
    radioDot: {
      width: 9,
      height: 9,
      borderRadius: 5,
      backgroundColor: C.teal
    },
    startPanel: {
      padding: 24,
      borderRadius: 23,
      backgroundColor: C.card,
      borderWidth: 1,
      borderColor: C.line,
      gap: 18,
      alignItems: 'stretch'
    },
    startButton: {
      backgroundColor: C.action,
      borderRadius: 17,
      minHeight: 57,
      padding: 16,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 13
    },
    startText: {
      fontFamily: font,
      fontSize: 18,
      fontWeight: '800',
      color: C.onAction
    },
    skip: {
      minHeight: 48,
      alignItems: 'center',
      justifyContent: 'center',
      marginTop: -10
    },
    skipText: {
      fontFamily: font,
      fontSize: 13,
      color: C.soft,
      textDecorationLine: 'underline'
    },
    footer: {
      fontFamily: font,
      fontSize: 11,
      color: C.muted,
      textAlign: 'center',
      marginTop: -14
    }
  });
}
export default Landing;
