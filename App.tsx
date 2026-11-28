import React, { useState, useEffect, useRef, useMemo } from 'react';
import { View, Text, TextInput, StyleSheet, ScrollView, Pressable, Image, Platform, Switch, Modal, ActivityIndicator, KeyboardAvoidingView, useWindowDimensions, useColorScheme } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import Ionicons from '@expo/vector-icons/Ionicons';
import * as Speech from 'expo-speech';
import AsyncStorage from '@react-native-async-storage/async-storage';
import content from './src/content.json';
import { vehicles, categories, words } from './src/catalog.cjs';
import Landing from './src/Landing';
import Garage from './src/Garage';
import Adventure from './src/Adventure';
import PartsDiagram from './src/PartsDiagram';
import TestDrive from './src/TestDrive';
import { completedStages, stages } from './src/adventure.cjs';
import Settings from './src/Settings';
import { lightPalette, darkPalette, resolveTheme, Palette } from './src/theme';
import { art } from './src/art';
import { emptyProgress, restore, toggle, stars, Progress, BuilderProfile } from './src/progress.cjs';
type Icon = React.ComponentProps<typeof Ionicons>['name'];
const tabs = [['Learn', 'compass-outline'], ['Garage', 'car-sport-outline'], ['Adventure', 'map-outline'], ['Build', 'hammer-outline'], ['Parts', 'construct-outline']] as const;
const partCount = content.PARTS_VEHICLES.reduce((sum, vehicle) => sum + vehicle.parts.length, 0);
const KEY = 'brickyard-buddies:v1';
function App() {
  return <SafeAreaProvider><Main /></SafeAreaProvider>;
}
function Main() {
  const [landing, setLanding] = useState(true);
  const homeDraft=useRef<BuilderProfile | undefined>(undefined);
  const [category, setCategory] = useState('all');
  const [p, setP] = useState(emptyProgress),
    [ready, setReady] = useState(false),
    [tab, setTab] = useState('Learn'),
    [settings, setSettings] = useState(false),
    [collection, setCollection] = useState(false),
    [vehicle, setVehicle] = useState(0),
    [part, setPart] = useState<number | null>(null),
    [partsZoom,setPartsZoom]=useState(false),
    [feedback, setFeedback] = useState('Tap a picture to start. Take your time!'),
    [speaking, setSpeaking] = useState(false),
    [storageError, setStorageError] = useState('');
  const systemTheme = useColorScheme();
  const dark = resolveTheme(p.theme, systemTheme),
    C = dark ? darkPalette : lightPalette;
  const s = useMemo(() => createStyles(C), [C]);
  const partsHeroY=useRef(0),partsChooserY=useRef(0),partsRail=useRef<ScrollView>(null),partsRailX=useRef(0);
  const scroll = useRef<ScrollView>(null),
    persist = useRef(Promise.resolve()),
    {
      width,height
    } = useWindowDimensions();
  useEffect(() => {
    AsyncStorage.getItem(KEY).then(raw => {
      if (raw) setP(restore(JSON.parse(raw)));
    }).catch(() => setStorageError('Saved progress could not be loaded. You can still play.')).finally(() => setReady(true));
    return () => {
      Speech.stop();
    };
  }, []);
  useEffect(() => {
    if (ready) persist.current = persist.current.then(() => AsyncStorage.setItem(KEY, JSON.stringify(p))).catch(() => setStorageError('Progress could not be saved on this device.'));
  }, [p, ready]);
  const update = (patch: Partial<Progress>) => setP(prev => ({
    ...prev,
    ...patch
  }));
  const hear = (text: string, onHeard?: () => void) => {
    Speech.stop();
    if (p.muted) {
      setFeedback('Voice is off. Turn it on in your comfort settings.');
      return;
    }
    setSpeaking(true);
    Speech.speak(text, {
      language: 'en-US',
      rate: p.slow ? 0.65 : 0.85,
      onDone: () => {
        setSpeaking(false);
        onHeard?.();
      },
      onStopped: () => setSpeaking(false),
      onError: () => {
        setSpeaking(false);
        setFeedback('Voice is unavailable. You can read everything on the cards.');
      }
    });
  };
  const changeTab = (t: string) => {
    if (t === 'Parts') setPart(null);
    setTab(['Words', 'Quiz'].includes(t) ? 'Adventure' : t);
    setCollection(false);
    setPartsZoom(false);
    setFeedback('Tap a picture to start. Take your time!');
    Speech.stop();
    setSpeaking(false);
    scroll.current?.scrollTo({
      y: 0,
      animated: false
    });
  };
  const mark = (key: 'heard' | 'words', value: string) => setP(prev => ({
    ...prev,
    [key]: prev[key].includes(value) ? prev[key] : [...prev[key], value]
  }));
  const filteredVehicles = vehicles.map((v, i) => ({
    ...v,
    index: i
  })).filter(v => category === 'all' || v.category === category);
  const v = vehicles[vehicle], pv = content.PARTS_VEHICLES[vehicle], found = p.found[pv.key] || [];
  const selectPart = (i:number) => {
    setPart(i);
    setP(prev => ({...prev,found:{...prev.found,[pv.key]:Array.from(new Set([...(prev.found[pv.key]||[]),i]))}}));
  };
  const Button = ({
    label,
    onPress,
    secondary = false,
    icon = 'arrow-forward',
    disabled = false
  }: {
    label: string;
    onPress: () => void;
    secondary?: boolean;
    icon?: Icon;
    disabled?: boolean;
  }) => <Pressable accessibilityRole="button" disabled={disabled} onPress={onPress} style={({
    pressed
  }) => [s.button, secondary && s.secondary, disabled && {
    opacity: 0.45
  }, pressed && {
    opacity: 0.7
  }]}><Ionicons name={icon} size={19} color={secondary ? C.ink : C.onAction} /><Text style={[s.buttonText, secondary && {
      color: C.ink
    }]}>{label}</Text></Pressable>;
  const ProgressBar = ({
    value,
    total
  }: {
    value: number;
    total: number;
  }) => <View accessibilityRole="progressbar" accessibilityValue={{
    min: 0,
    max: total,
    now: value
  }} style={s.track}><View style={[s.fill, {
      width: `${Math.min(100, value / total * 100)}%`
    }]} /></View>;
  const Heading = ({
    eyebrow,
    title,
    description
  }: {
    eyebrow: string;
    title: string;
    description: string;
  }) => <View style={s.heading}><Text style={s.eyebrow}>{eyebrow}</Text><Text accessibilityRole="header" style={s.title}>{title}</Text><Text style={s.body}>{description}</Text></View>;
  const focusPartsDiagram=()=>requestAnimationFrame(()=>scroll.current?.scrollTo({y:Math.max(0,partsHeroY.current-12),animated:!p.calm}));
  const choosePartsVehicle=(index:number)=>{Speech.stop();setSpeaking(false);setVehicle(index);setPart(null);focusPartsDiagram()};
  const partsPicker=<View testID="parts-vehicle-chooser" onLayout={e=>{partsChooserY.current=e.nativeEvent.layout.y}} style={{gap:2}}><View style={s.sectionRow}><Text style={s.partsChooserTitle}>Choose a vehicle</Text><View style={{flexDirection:'row',gap:6}}><Pressable accessibilityRole="button" accessibilityLabel="Previous vehicle choices" style={s.iconButton} onPress={()=>partsRail.current?.scrollTo({x:Math.max(0,partsRailX.current-350),animated:!p.calm})}><Ionicons name="chevron-back" size={21} color={C.ink}/></Pressable><Pressable accessibilityRole="button" accessibilityLabel="More vehicle choices" style={s.iconButton} onPress={()=>partsRail.current?.scrollTo({x:partsRailX.current+350,animated:!p.calm})}><Ionicons name="chevron-forward" size={21} color={C.ink}/></Pressable></View></View><ScrollView testID="parts-vehicle-rail" ref={partsRail} horizontal showsHorizontalScrollIndicator={false} scrollEventThrottle={16} onScroll={e=>{partsRailX.current=e.nativeEvent.contentOffset.x}} contentContainerStyle={{gap:10,paddingVertical:3,paddingHorizontal:2}}>{content.PARTS_VEHICLES.map((item,index)=>({...item,index})).filter(item=>category==='all'||vehicles[item.index].category===category).map(item=><Pressable accessibilityRole="button" accessibilityLabel={`Show parts of ${item.name}`} accessibilityState={{selected:vehicle===item.index}} key={item.key} onPress={()=>choosePartsVehicle(item.index)} style={[s.partsThumb,vehicle===item.index&&s.selected]}><Image source={art[item.art]} style={s.partsThumbArt} resizeMode="contain"/><Text style={s.partsThumbName}>{item.name}</Text><Text style={s.partsThumbProgress}>{p.found[item.key]?.length||0} / 9 parts</Text></Pressable>)}</ScrollView></View>;
  const CategoryFilter = () => <ScrollView horizontal={true} showsHorizontalScrollIndicator={false} contentContainerStyle={s.chips}>{[{
      id: 'all',
      label: 'All vehicles'
    }, ...categories].map(c => <Pressable accessibilityRole="button" accessibilityState={{
      selected: category === c.id
    }} onPress={() => {
      setCategory(c.id);
      if (tab === 'Build' && c.id !== 'all' && vehicles.find(v => v.art === p.vehicle)?.category !== c.id) update({
        vehicle: vehicles.find(v => v.category === c.id)!.art,
        built: false
      });
      if (c.id !== 'all' && vehicles[vehicle].category !== c.id) {
        setVehicle(vehicles.findIndex(v => v.category === c.id));
        setPart(null);
      }
    }} style={[s.material,tab==='Parts'&&s.partsFilterChip, category === c.id && s.selected]} key={c.id}><Text style={[s.body,tab==='Parts'&&s.partsFilterText]}>{c.label}</Text></Pressable>)}</ScrollView>;
  const settingsPanel = <Settings visible={settings} onClose={() => setSettings(false)} progress={p} onUpdate={update} palette={C} onStopVoice={() => {
    Speech.stop();
    setSpeaking(false);
  }} />;
  if (!ready) return <SafeAreaView style={s.root}><ActivityIndicator color={C.orange} style={{
      marginTop: 100
    }} /></SafeAreaView>;
  const openVehicle = (key:string) => {
    const index=vehicles.findIndex(vehicle=>vehicle.art===key);
    if(index<0)return;
    setCategory('all');
    setVehicle(index);
    setPart(null);
    changeTab('Learn');
    setLanding(false);
  };
  if (landing) return <><Landing dark={dark} palette={C} onOpenSettings={() => setSettings(true)} profile={p.profile || undefined} draft={homeDraft.current} muted={p.muted} onOpenVehicle={(key,draft)=>{
      homeDraft.current=draft;
      openVehicle(key);
    }} onQuietChange={muted => update({
      muted
    })} onStart={profile => {
      homeDraft.current=undefined;
      update({
        profile,
        favorites: Array.from(new Set([...p.favorites, ...profile.interests]))
      });
      setCategory('all');
      setVehicle(Math.max(0, vehicles.findIndex(v => v.art === profile.interests[0])));
      changeTab(profile.activity);
      setLanding(false);
    }} />{settingsPanel}</>;
  return <SafeAreaView style={s.root} edges={['top', 'left', 'right']}><StatusBar style={dark ? 'light' : 'dark'} /><View style={[s.top,tab==='Parts'&&!collection&&{paddingVertical:10}]}><Pressable accessibilityRole="button" accessibilityLabel="Home and vehicle interests" onPress={() => {
        Speech.stop();
        setSpeaking(false);
        setLanding(true);
      }} style={s.brandMark}><Ionicons name="home-outline" size={25} color={C.orange} /></Pressable><View style={{
        flex: 1
      }}><Text numberOfLines={tab==='Parts'?1:undefined} style={[s.brand,tab==='Parts'&&{fontSize:16}]}>{"vehicle "}<Text style={{
            color: C.orange
          }}>{"buddies"}</Text></Text>{(tab!=='Parts'||width>=360)&&<Text style={s.tagline}>{"EVERY VEHICLE. A NEW DISCOVERY."}</Text>}</View><Pressable accessibilityRole="button" accessibilityLabel="View your badges" onPress={() => setCollection(!collection)} style={s.starPill}><Text style={s.starText}>{"\u2605 "}{stars(p)}</Text></Pressable><Pressable accessibilityRole="button" accessibilityLabel="Comfort settings" onPress={() => setSettings(true)} style={s.iconButton}><Ionicons name="options-outline" size={23} color={C.ink} /></Pressable></View><ScrollView ref={scroll} contentContainerStyle={[s.content, {
      maxWidth: 960
    },tab==='Parts'&&!collection&&s.partsCompactContent]} showsVerticalScrollIndicator={false}>{feedback.includes('Voice') && <Text accessibilityLiveRegion="polite" style={s.notice}>{feedback}</Text>}{!!storageError && <Text accessibilityRole="alert" style={s.notice}>{storageError}</Text>}{!collection && ['Learn', 'Build', 'Parts'].includes(tab) && <CategoryFilter />}{speaking && <Pressable accessibilityRole="button" accessibilityLabel="Stop speaking" onPress={() => {
        Speech.stop();
        setSpeaking(false);
      }} style={s.notice}><Text style={s.body}>{"\u25FC Stop voice"}</Text></Pressable>}{collection ? <><Heading eyebrow="YOUR LITTLE WINS" title="Look how far you\\u2019ve come!" description="Every discovery counts. Explore at your own pace." /><View style={s.grid}>{[['🗺️', 'Adventure trail', `${completedStages(p)} of ${stages.length} levels complete`], ['🚚', 'Vehicle explorer', `${p.heard.length} of ${vehicles.length} vehicles heard`], ['📖', 'Word collector', `${p.words.length} of ${words.length} words heard`], ['🔎', 'Parts detective', `${Object.values(p.found).reduce((a, b) => a + b.length, 0)} of ${partCount} parts found`], ['🏗️', 'Little maker', p.built ? 'Your model is complete!' : 'Build your first model']].map(([emoji, title, desc]) => <View style={[s.card, {
            width: width > 650 ? '48%' : '100%'
          }]} key={title}><Text style={{
              fontSize: 35
            }}>{emoji}</Text><Text style={s.h2}>{title}</Text><Text style={s.body}>{desc}</Text></View>)}</View>{p.favorites.length > 0 && <><Text style={s.h2}>{"Your favorite buddies"}</Text><View style={s.grid}>{vehicles.filter(item => p.favorites.includes(item.art)).map(item => <Pressable accessibilityRole="button" onPress={() => {
              setCategory('all');
              setVehicle(vehicles.findIndex(v => v.art === item.art));
              changeTab('Learn');
            }} style={[s.pick, {
              width: '47%'
            }]} key={item.art}><Image source={art[item.art]} style={s.pickArt} resizeMode="contain" /><Text style={s.pickName}>{item.name}</Text></Pressable>)}</View></>}<Button label="Back to exploring" onPress={() => setCollection(false)} /></> : <>{tab === 'Garage' && <Garage palette={C} onOpenVehicle={openVehicle} inline/>}{tab === 'Learn' && <><View style={s.welcome}><View style={{
              flex: 1
            }}><Text style={s.eyebrow}>{"WELCOME, "}{p.profile?.nickname?.toUpperCase() || 'LITTLE EXPLORER'}</Text><Text style={s.heroTitle}>{'On the road.\nAcross the water.'}</Text><Text style={s.body}>{"Meet cars, emergency helpers, construction machines, motorcycles, and boats."}</Text><Pressable onPress={() => changeTab('Parts')} accessibilityRole="button" style={s.heroLink}><Text style={s.link}>{"Let\u2019s discover their parts  \u2192"}</Text></Pressable></View><Image source={art[v.art]} resizeMode="contain" style={s.heroArt} /></View><View style={s.sectionRow}><Text style={s.h2}>{"Meet your crew"}</Text><Text style={s.small}>{vehicles.length}{" vehicle buddies"}</Text></View><View style={[s.card, {
            padding: 16
          }]}><View style={s.sectionRow}><Text style={s.pickName}>{"Your discovery journey"}</Text><Text style={s.link}>{p.heard.length}{" / "}{vehicles.length}</Text></View><ProgressBar value={p.heard.length} total={vehicles.length} /></View><ScrollView horizontal={true} showsHorizontalScrollIndicator={false} contentContainerStyle={{
            gap: 10,
            paddingVertical: 6
          }}>{filteredVehicles.map(item => <Pressable accessibilityRole="button" accessibilityState={{
              selected: vehicle === item.index
            }} onPress={() => setVehicle(item.index)} style={[s.miniPick, vehicle === item.index && s.selected]} key={item.art}><Image source={art[item.art]} resizeMode="contain" style={{
                width: 88,
                height: 62
              }} /><Text style={s.small}>{item.name.replace(' Truck', '')}</Text></Pressable>)}</ScrollView><View style={s.vehicleHero}><View style={s.sectionRow}><Text style={s.eyebrow}>{"BUDDY "}{String(vehicle + 1).padStart(2, '0')}{" / "}{vehicles.length}</Text><Pressable accessibilityRole="button" accessibilityLabel={p.favorites.includes(v.art) ? 'Remove favorite' : 'Save favorite'} onPress={() => update({
                favorites: toggle(p.favorites, v.art)
              })} style={s.iconButton}><Ionicons name={p.favorites.includes(v.art) ? 'heart' : 'heart-outline'} size={24} color={C.orange} /></Pressable></View><Image source={art[v.art]} resizeMode="contain" style={s.mainArt} /><Text style={s.vehicleName}>{v.name}</Text><Text style={s.body}>{v.purpose}</Text></View><View style={s.card}><Text style={s.h2}>{"\uD83D\uDC40 What it looks like"}</Text><Text style={s.body}>{v.look}</Text><Text style={[s.h2, {
              marginTop: 18
            }]}>{"\uD83D\uDD0E Parts to spot"}</Text><View style={s.chips}>{v.parts.map(x => <View style={s.chip} key={x}><Text style={s.small}>{x}</Text></View>)}</View><Text style={[s.h2, {
              marginTop: 16
            }]}>{"\uD83D\uDCCD Where you see it"}</Text><Text style={s.body}>{v.see}</Text>{v.fact && <><Text style={s.h2}>Did you know?</Text><Text style={s.body}>{v.fact}</Text></>}<View style={s.actions}><Button label={p.heard.includes(v.art) ? 'Hear it again' : 'Hear this buddy'} icon="volume-high-outline" onPress={() => hear(`${v.name}. ${v.look} ${v.purpose} ${v.see}${v.fact ? ` ${v.fact}` : ''}`, () => mark('heard', v.art))} /><Button label="Next buddy" secondary={true} onPress={() => setVehicle(filteredVehicles[(Math.max(0, filteredVehicles.findIndex(v => v.index === vehicle)) + 1) % filteredVehicles.length].index)} /></View></View>{(v.category === 'road' || v.category === 'emergency') && <TestDrive key={v.art} vehicle={v} palette={C} calm={p.calm} />}<Pressable accessibilityRole="button" onPress={() => changeTab('Build')} style={s.mission}><Text style={{
              fontSize: 32
            }}>{"\uD83C\uDFD7\uFE0F"}</Text><View style={{
              flex: 1
            }}><Text style={s.h2}>{"Make something amazing"}</Text><Text style={s.body}>{"Turn everyday materials into your own vehicle."}</Text></View><Ionicons name="arrow-forward" size={22} color={C.orange} /></Pressable></>}{tab === 'Adventure' && <Adventure progress={p} palette={C} onProgressChange={setP} onSpeak={hear} onStop={() => {
          Speech.stop();
          setSpeaking(false);
        }} onNavigate={() => scroll.current?.scrollTo({
          y: 0,
          animated: !p.calm
        })} />}{tab === 'Build' && <><Heading eyebrow="THE MAKER CORNER" title="Dream it. Build it." description="Make any of your favorite vehicles, one small step at a time. Ask a grown-up to help with tools." /><View style={s.card}><Text style={s.step}>{"01  CHOOSE YOUR BUDDY"}</Text><Text style={s.h2}>{"What will you build today?"}</Text><View style={s.grid}>{filteredVehicles.map(item => <Pressable accessibilityRole="button" accessibilityState={{
                selected: p.vehicle === item.art
              }} onPress={() => update({
                vehicle: item.art,
                built: false
              })} style={[s.pick, {
                width: '47%'
              }, p.vehicle === item.art && s.selected]} key={item.art}><Image source={art[item.art]} style={s.pickArt} resizeMode="contain" /><Text style={s.pickName}>{item.name}</Text></Pressable>)}</View></View><View style={s.card}><Text style={s.step}>{"02  GATHER YOUR MATERIALS"}</Text><Text style={s.body}>{"Pick everything you want to use."}</Text><View style={s.chips}>{content.MATERIALS.map(m => <Pressable accessibilityRole="checkbox" accessibilityState={{
                checked: p.materials.includes(m.name)
              }} onPress={() => update({
                materials: toggle(p.materials, m.name),
                built: false
              })} style={[s.material, p.materials.includes(m.name) && s.correct]} key={m.name}><Text style={s.body}>{m.label}{p.materials.includes(m.name) ? ' ✓' : ''}</Text></Pressable>)}</View></View><View style={s.card}><Text style={s.step}>{"03  BRING IT TO LIFE"}</Text><Text style={s.h2}>{"Little hands, big imagination."}</Text><Text style={s.body}>{vehicles.find(x => x.art === p.vehicle)?.build}{" Take a break whenever you need one."}</Text><Button disabled={!p.materials.length} label={p.built ? '✓ Model completed' : 'My model is ready!'} icon="checkmark-circle-outline" onPress={() => update({
              built: true
            })} />{!p.materials.length && <Text style={s.small}>{"Choose some materials to begin."}</Text>}</View><View style={s.card}><Text style={s.step}>{"04  SHOW & TELL"}</Text><Text style={s.body}>{"Share your creation with a parent or teacher."}</Text><Text style={s.say}>{"\u201CI made a "}{vehicles.find(x => x.art === p.vehicle)?.name || 'Dump Truck'}{". "}{vehicles.find(x => x.art === p.vehicle)?.purpose}{"\u201D"}</Text><Button label="Hear my sentence" icon="volume-high-outline" onPress={() => hear(`I made a ${vehicles.find(x => x.art === p.vehicle)?.name}. ${vehicles.find(x => x.art === p.vehicle)?.purpose}`)} /></View></>}{tab==='Parts'&&<>
<View testID="parts-compact-heading" style={s.partsCompactHeading}><Text style={s.partsCompactEyebrow}>THE DISCOVERY GARAGE</Text><Text accessibilityRole="header" style={[s.partsPageTitle,width<360&&{fontSize:22,lineHeight:28}]}>Every part has a purpose.</Text></View>
{partsPicker}
<View testID="parts-detail-card" onLayout={e=>{partsHeroY.current=e.nativeEvent.layout.y}} style={[s.card,{padding:16}]}><View style={s.sectionRow}><Pressable accessibilityRole="button" accessibilityLabel="Back to vehicle choices" onPress={()=>scroll.current?.scrollTo({y:Math.max(0,partsChooserY.current-12),animated:!p.calm})} style={{flex:1,flexDirection:'row',alignItems:'center',gap:7,minHeight:44}}><Text style={[s.partsVehicleName,{flexShrink:1}]}>{pv.name}</Text><Ionicons name="chevron-down" size={16} color={C.soft}/></Pressable><Text style={s.partsFoundCount}>{found.length} / 9 found</Text><Pressable accessibilityRole="button" accessibilityLabel="Expand vehicle diagram" style={s.iconButton} onPress={()=>setPartsZoom(true)}><Ionicons name="expand-outline" size={22} color={C.ink}/></Pressable></View><ProgressBar value={found.length} total={9}/><PartsDiagram vehicle={pv} found={found} activePart={part} onSelect={selectPart} palette={C} maxHeight={Math.max(120,Math.min(460,height-380))}/><Text accessibilityLiveRegion="polite" style={s.partsActiveLabel}>{part===null?'Tap a number to discover its part.':`${part+1}. ${pv.parts[part].name}`}</Text><Text style={s.partsLocation}>{v.see}</Text></View>
{pv.parts.map((pt,i)=><Pressable key={i} accessibilityRole="button" onPress={()=>selectPart(i)} style={[s.card,part===i&&s.selected]}><View style={s.sectionRow}><Text style={[s.h2,{flex:1}]}>{i+1}. {pt.name}</Text>{found.includes(i)&&<Text style={s.link}>✓ Found</Text>}</View><Text style={s.subhead}>WHAT IT LOOKS LIKE</Text><Text style={s.body}>{pt.looks}</Text><Text style={s.subhead}>WHAT IT DOES</Text><Text style={s.body}>{pt.does}</Text><Button label="Hear this part" icon="volume-high-outline" secondary onPress={()=>{selectPart(i);hear(`${pt.name}. ${pt.looks} ${pt.does}`)}}/></Pressable>)}
<Button label="Next vehicle" onPress={()=>{choosePartsVehicle(filteredVehicles[(Math.max(0,filteredVehicles.findIndex(v=>v.index===vehicle))+1)%filteredVehicles.length].index)}}/>
</>}</>}<Text style={s.footer}>{"Made for curious minds. At your own pace. \u2661"}</Text></ScrollView><View style={s.navWrap}><SafeAreaView edges={['bottom']} style={s.nav}>{tabs.map(([name, icon]) => <Pressable accessibilityRole="tab" accessibilityState={{
          selected: tab === name && !collection
        }} accessibilityLabel={name} onPress={() => changeTab(name)} style={[s.tab, tab === name && !collection && s.activeTab]} key={name}><Ionicons name={icon} size={23} color={tab === name && !collection ? C.orange : C.soft} /><Text style={[s.tabText, tab === name && !collection && {
            color: C.orange
          }]}>{name}</Text>{tab === name && !collection && <View style={s.tabDot} />}</Pressable>)}</SafeAreaView></View><Modal visible={partsZoom&&tab==='Parts'&&!collection} animationType="none" onRequestClose={()=>setPartsZoom(false)}><SafeAreaView style={[s.root,{padding:16}]}><View style={s.sectionRow}><Text style={[s.partsVehicleName,{flex:1}]}>{pv.name}</Text><Pressable accessibilityRole="button" accessibilityLabel="Close expanded diagram" style={s.iconButton} onPress={()=>setPartsZoom(false)}><Ionicons name="close" size={25} color={C.ink}/></Pressable></View><View style={{flex:1,justifyContent:'center'}}><PartsDiagram vehicle={pv} found={found} activePart={part} onSelect={selectPart} palette={C} maxHeight={Math.max(120,height-190)}/></View><Text style={s.partsActiveLabel}>{part===null?'Tap a number to explore a part.':`${part+1}. ${pv.parts[part].name}`}</Text></SafeAreaView></Modal>{settingsPanel}</SafeAreaView>;
}
const font = Platform.select({
  web: '"Comic Sans MS", "Chalkboard SE", "Segoe UI", system-ui',
  ios: 'Chalkboard SE',
  android: 'sans-serif-medium'
});
function createStyles(C: Palette) {
  return StyleSheet.create({
    partsCompactContent:{padding:14,paddingBottom:18,gap:10},
    partsCompactHeading:{gap:2,paddingVertical:2},
    partsCompactEyebrow:{fontSize:9,lineHeight:12,fontWeight:'800',letterSpacing:1.2,color:C.subheading},
    partsPageTitle:{fontFamily:font,fontSize:24,lineHeight:30,fontWeight:'900',color:C.ink},
    partsFilterChip:{minHeight:44,paddingVertical:9,paddingHorizontal:12},
    partsFilterText:{fontSize:12,lineHeight:18},
    partsChooserTitle:{fontFamily:font,fontSize:13,fontWeight:'800',color:C.ink},
    partsThumb:{width:96,minHeight:98,padding:6,gap:2,borderWidth:1.5,borderColor:C.line,borderRadius:16,backgroundColor:C.card,alignItems:'center'},
    partsThumbArt:{width:78,height:42},
    partsThumbName:{fontFamily:font,fontSize:10,lineHeight:13,minHeight:26,fontWeight:'800',color:C.ink,textAlign:'center'},
    partsThumbProgress:{fontFamily:font,fontSize:9,lineHeight:12,color:C.soft},
    partsVehicleName:{fontFamily:font,fontSize:20,lineHeight:26,fontWeight:'800',color:C.ink},
    partsFoundCount:{fontFamily:font,fontSize:11,lineHeight:17,fontWeight:'800',color:C.teal},
    partsActiveLabel:{fontFamily:font,fontSize:14,lineHeight:20,minHeight:40,padding:10,borderRadius:12,backgroundColor:C.pale,color:C.ink,fontWeight:'800',textAlign:'center'},
    partsLocation:{fontFamily:font,fontSize:12,lineHeight:18,color:C.soft},
    root: {
      flex: 1,
      backgroundColor: C.cream
    },
    top: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 10,
      paddingHorizontal: 14,
      paddingVertical: 15,
      borderBottomWidth: 1,
      borderColor: C.line
    },
    brandMark: {
      width: 43,
      height: 43,
      borderRadius: 14,
      backgroundColor: C.pale,
      alignItems: 'center',
      justifyContent: 'center'
    },
    brand: {
      fontFamily: font,
      fontSize: 18,
      fontWeight: '900',
      color: C.ink,
      letterSpacing: -0.7
    },
    tagline: {
      fontSize: 8,
      letterSpacing: 1.3,
      color: C.soft,
      marginTop: 3
    },
    iconButton: {
      minWidth: 44,
      minHeight: 44,
      alignItems: 'center',
      justifyContent: 'center'
    },
    starPill: {
      backgroundColor: C.pale,
      padding: 10,
      borderRadius: 15
    },
    starText: {
      fontSize: 16,
      fontWeight: '800',
      color: C.star
    },
    content: {
      width: '100%',
      alignSelf: 'center',
      padding: 20,
      gap: 16,
      paddingBottom: 25
    },
    welcome: {
      backgroundColor: C.hero,
      borderWidth: 1,
      borderColor: C.line,
      borderRadius: 26,
      padding: 24,
      flexDirection: 'row',
      alignItems: 'center',
      overflow: 'hidden',
      minHeight: 220
    },
    eyebrow: {
      fontSize: 10,
      fontWeight: '800',
      letterSpacing: 1.7,
      color: C.subheading,
      marginBottom: 9
    },
    heroTitle: {
      fontFamily: font,
      fontSize: 29,
      fontWeight: '900',
      lineHeight: 37,
      color: C.ink,
      marginBottom: 10
    },
    heroArt: {
      width: '38%',
      height: 155,
      marginRight: -12,
      backgroundColor: 'transparent',
      borderRadius: 18
    },
    heroLink: {
      minHeight: 48,
      justifyContent: 'center'
    },
    link: {
      fontFamily: font,
      color: C.teal,
      fontSize: 14,
      fontWeight: '800'
    },
    heading: {
      paddingTop: 12,
      paddingBottom: 6,
      gap: 6
    },
    title: {
      fontFamily: font,
      fontSize: 31,
      fontWeight: '900',
      color: C.ink,
      lineHeight: 40
    },
    body: {
      fontFamily: font,
      color: C.soft,
      fontSize: 15,
      lineHeight: 23
    },
    h2: {
      fontFamily: font,
      fontSize: 18,
      fontWeight: '800',
      color: C.ink,
      lineHeight: 25,
      marginBottom: 5
    },
    sectionRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      gap: 8
    },
    small: {
      fontFamily: font,
      fontSize: 12,
      color: C.soft,
      lineHeight: 18
    },
    card: {
      backgroundColor: C.card,
      borderRadius: 22,
      padding: 22,
      borderWidth: 1.5,
      borderColor: C.line,
      gap: 6,
      boxShadow: '0px 4px 0px rgba(45,42,74,0.05)'
    },
    track: {
      height: 9,
      borderRadius: 9,
      backgroundColor: C.track,
      overflow: 'hidden',
      marginTop: 8
    },
    fill: {
      height: 9,
      borderRadius: 9,
      backgroundColor: C.orange
    },
    miniPick: {
      borderWidth: 1.5,
      borderColor: C.line,
      borderRadius: 18,
      padding: 10,
      backgroundColor: C.card,
      alignItems: 'center',
      width: 117
    },
    selected: {
      borderColor: C.orange,
      backgroundColor: C.selected
    },
    vehicleHero: {
      borderRadius: 24,
      padding: 22,
      alignItems: 'center',
      backgroundColor: C.card,
      borderWidth: 1.5,
      borderColor: C.line,
      boxShadow: '0px 4px 12px rgba(45,42,74,0.05)'
    },
    mainArt: {
      width: '100%',
      height: 230
    },
    vehicleName: {
      fontFamily: font,
      color: C.ink,
      fontSize: 28,
      fontWeight: '900',
      marginVertical: 10
    },
    chips: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 9,
      marginTop: 8
    },
    chip: {
      borderRadius: 20,
      paddingHorizontal: 13,
      paddingVertical: 9,
      backgroundColor: C.pale,
      borderWidth: 1,
      borderColor: C.line
    },
    actions: {
      gap: 10,
      marginTop: 12
    },
    button: {
      backgroundColor: C.action,
      borderRadius: 15,
      minHeight: 51,
      padding: 13,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 9,
      marginTop: 8
    },
    secondary: {
      backgroundColor: C.card,
      borderWidth: 1.5,
      borderColor: C.line
    },
    buttonText: {
      fontFamily: font,
      fontSize: 15,
      fontWeight: '800',
      color: C.onAction
    },
    mission: {
      flexDirection: 'row',
      gap: 15,
      alignItems: 'center',
      padding: 20,
      borderRadius: 22,
      backgroundColor: C.mission,
      borderWidth: 1,
      borderColor: C.successBorder
    },
    grid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 12
    },
    pick: {
      backgroundColor: C.card,
      borderWidth: 1.5,
      borderColor: C.line,
      borderRadius: 18,
      padding: 12,
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: 120,
      gap: 6
    },
    pickArt: {
      width: '100%',
      height: 78
    },
    pickName: {
      fontFamily: font,
      color: C.ink,
      fontWeight: '800',
      fontSize: 14,
      textAlign: 'center'
    },
    quizPick: {
      backgroundColor: C.card,
      borderWidth: 2,
      borderColor: C.line,
      borderRadius: 20,
      padding: 16,
      gap: 8,
      alignItems: 'center'
    },
    quizArt: {
      width: '100%',
      height: 100
    },
    correct: {
      borderColor: C.teal,
      backgroundColor: C.success
    },
    notice: {
      backgroundColor: C.pale,
      padding: 18,
      borderRadius: 16,
      borderWidth: 1,
      borderColor: C.line
    },
    word: {
      backgroundColor: C.card,
      borderRadius: 18,
      borderWidth: 1,
      borderColor: C.line,
      borderLeftWidth: 6,
      padding: 16,
      flexDirection: 'row',
      alignItems: 'center',
      gap: 13,
      minHeight: 108
    },
    number: {
      height: 36,
      width: 36,
      borderRadius: 18,
      alignItems: 'center',
      justifyContent: 'center'
    },
    numberText: {
      color: C.onAction,
      fontFamily: font,
      fontWeight: '900',
      fontSize: 15
    },
    step: {
      fontSize: 11,
      fontWeight: '900',
      letterSpacing: 1.4,
      color: C.subheading,
      marginBottom: 10
    },
    material: {
      padding: 13,
      borderRadius: 17,
      borderWidth: 1.5,
      borderColor: C.line,
      backgroundColor: C.cream,
      minHeight: 48
    },
    say: {
      fontFamily: font,
      fontSize: 18,
      lineHeight: 29,
      color: C.ink,
      padding: 18,
      backgroundColor: C.pale,
      borderRadius: 15,
      marginTop: 10
    },
    stage: {
      width: '100%',
      aspectRatio: 1.5,
      marginVertical: 12
    },
    stageImage: {
      width: '100%',
      height: '100%'
    },
    dot: {
      position: 'absolute',
      width: 44,
      height: 44,
      borderRadius: 22,
      backgroundColor: C.action,
      borderWidth: 3,
      borderColor: C.onAction,
      alignItems: 'center',
      justifyContent: 'center',
      transform: [{
        translateX: -22
      }, {
        translateY: -22
      }]
    },
    partLabel: {
      fontFamily: font,
      color: C.ink,
      fontSize: 16,
      fontWeight: '800',
      textAlign: 'center',
      backgroundColor: C.pale,
      padding: 14,
      borderRadius: 12
    },
    subhead: {
      fontSize: 10,
      fontWeight: '900',
      letterSpacing: 1.1,
      color: C.subheading,
      marginTop: 12
    },
    footer: {
      fontFamily: font,
      textAlign: 'center',
      fontSize: 12,
      color: C.soft,
      paddingVertical: 18
    },
    navWrap: {
      backgroundColor: C.card,
      borderTopWidth: 1,
      borderColor: C.line
    },
    nav: {
      width: '100%',
      maxWidth: 800,
      alignSelf: 'center',
      flexDirection: 'row',
      paddingHorizontal: 10,
      paddingTop: 8
    },
    tab: {
      flex: 1,
      minHeight: 66,
      borderRadius: 17,
      alignItems: 'center',
      justifyContent: 'center',
      gap: 4,
      marginHorizontal: 3
    },
    activeTab: {
      backgroundColor: C.pale
    },
    tabText: {
      fontFamily: font,
      fontSize: 11,
      fontWeight: '700',
      color: C.soft
    },
    tabDot: {
      width: 4,
      height: 4,
      borderRadius: 2,
      backgroundColor: C.orange
    },
    overlay: {
      flex: 1,
      backgroundColor: 'rgba(45,42,74,0.4)',
      justifyContent: 'center',
      padding: 20
    },
    sheet: {
      backgroundColor: C.cream,
      borderRadius: 26,
      padding: 24,
      width: '100%',
      maxWidth: 500,
      alignSelf: 'center',
      gap: 14
    },
    setting: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 15,
      paddingVertical: 12,
      borderBottomWidth: 1,
      borderColor: C.line
    }
  });
}
export default App;
