import React, {useState} from 'react';
import {Image, Modal, Pressable, ScrollView, StyleSheet, Text, View, useWindowDimensions} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import Ionicons from '@expo/vector-icons/Ionicons';
import {art} from './art';
import {garageFamilies} from './garage';
import {garageArt} from './garage-art';
import type {Palette} from './theme';

type Family = (typeof garageFamilies)[number];
const sports = garageFamilies[1];

function ModelCollection({family,palette:C,wide,onOpenVehicle}:{family:Family;palette:Palette;wide:boolean;onOpenVehicle:(key:string)=>void}) {
  return <View style={s.section}>
    <View style={[s.intro,{backgroundColor:C.hero,borderColor:C.line}]}>
      <View style={s.words}>
        <Text accessibilityRole="header" style={[s.title,{color:C.ink}]}>{family.name}</Text>
        <Text style={[s.body,{color:C.soft}]}>{family.summary}</Text>
      </View>
      <Image source={art[family.art]} accessible={false} resizeMode="contain" style={s.introArt}/>
    </View>
    <View style={s.grid}>
      {family.models.map(([name,type,clue])=><View key={name} style={[
        s.model,{width:wide?'49%':'100%',backgroundColor:C.card,borderColor:C.line},
      ]}>
        <Image
          source={garageArt[name]}
          accessibilityLabel={`Illustration of the ${name}`}
          resizeMode="contain"
          style={[s.modelArt,{backgroundColor:C.hero}]}
        />
        <Text style={[s.type,{color:C.teal}]}>{type}</Text>
        <Text accessibilityRole="header" style={[s.name,{color:C.ink}]}>{name}</Text>
        <Text style={[s.body,{color:C.soft}]}>{clue}</Text>
      </View>)}
    </View>
    <Pressable accessibilityRole="button" accessibilityLabel="Open the garage buddy in Learn" onPress={()=>onOpenVehicle(family.buddy)}
      style={[s.back,s.learn,{backgroundColor:C.preview,borderColor:C.line}]}>
      <Ionicons name="compass-outline" size={22} color={C.teal}/>
      <Text style={[s.name,{color:C.ink}]}>Open the garage buddy in Learn</Text>
    </Pressable>
  </View>;
}

export default function Garage({palette:C,onOpenVehicle,inline=false}:{palette:Palette;onOpenVehicle:(key:string)=>void;inline?:boolean}) {
  const [family,setFamily] = useState<Family|null>(inline?sports:null);
  const {width} = useWindowDimensions();
  const close = () => setFamily(null);
  const openBuddy = (key:string) => {
    if (!inline) close();
    onOpenVehicle(key);
  };

  return <View style={s.section}>
    <Text accessibilityRole="header" style={[s.title,{color:C.ink}]}>Car Garage</Text>
    <Text style={[s.body,{color:C.soft}]}>Choose a collection to explore 12 real vehicles.</Text>
    <View style={s.grid}>{garageFamilies.map(item=>{
      const selected = inline && family?.id===item.id;
      return <Pressable key={item.id} accessibilityRole="button" accessibilityLabel={`Browse ${item.name}`}
        accessibilityState={{selected}} aria-selected={selected} onPress={()=>setFamily(item)}
        style={({pressed})=>[
          s.family,
          {
            width:width>=900?'15.5%':width>=560?'31.7%':'48%',
            backgroundColor:selected?C.preview:C.card,
            borderColor:selected?C.teal:C.line,
          },
          pressed&&{opacity:.75},
        ]}
      >
        <Image source={art[item.art]} accessible={false} resizeMode="contain" style={[s.cover,{backgroundColor:C.hero}]}/>
        <Text style={[s.name,{color:C.ink}]}>{item.name}</Text>
        <View style={s.row}>
          <Text style={[s.body,{color:C.soft,flex:1}]}>{item.models.length} models</Text>
          <Ionicons name={selected?'chevron-down':'chevron-forward'} size={17} color={C.teal}/>
        </View>
      </Pressable>;
    })}</View>
    {inline ? family && <ModelCollection family={family} palette={C} wide={width>=750} onOpenVehicle={openBuddy}/> :
      <Modal visible={family!==null} onRequestClose={close} animationType="none">
        <SafeAreaView style={[s.page,{backgroundColor:C.cream}]}>
          <View style={[s.toolbar,{borderColor:C.line}]}>
            <Pressable onPress={close} accessibilityRole="button" accessibilityLabel="Back to Car Garage" style={s.back}>
              <Ionicons name="arrow-back" size={23} color={C.teal}/>
              <Text style={[s.name,{color:C.ink}]}>Car Garage</Text>
            </Pressable>
          </View>
          {family && <ScrollView key={family.id} contentContainerStyle={s.collection}>
            <ModelCollection family={family} palette={C} wide={width>=750} onOpenVehicle={openBuddy}/>
          </ScrollView>}
        </SafeAreaView>
      </Modal>
    }
  </View>;
}

const s=StyleSheet.create({
  section:{gap:10},
  title:{fontSize:26,fontWeight:'900',lineHeight:34},
  body:{fontSize:14,lineHeight:20},
  name:{fontSize:16,fontWeight:'800',lineHeight:22,flexShrink:1},
  type:{fontSize:12,fontWeight:'800',lineHeight:17},
  grid:{flexDirection:'row',flexWrap:'wrap',gap:10},
  family:{padding:9,borderRadius:16,borderWidth:1,gap:6},
  cover:{height:78,width:'100%',borderRadius:10},
  row:{flexDirection:'row',alignItems:'center',gap:4},
  page:{flex:1},
  toolbar:{borderBottomWidth:1},
  back:{minHeight:48,paddingHorizontal:14,paddingVertical:10,flexDirection:'row',alignItems:'center',gap:9},
  collection:{width:'100%',maxWidth:750,alignSelf:'center',padding:16},
  intro:{padding:14,borderWidth:1,borderRadius:20,flexDirection:'row',alignItems:'center',gap:9},
  words:{flex:1,gap:4},
  introArt:{width:'34%',height:93},
  learn:{borderWidth:1,borderRadius:14,alignSelf:'flex-start'},
  model:{padding:12,borderRadius:16,borderWidth:1,gap:5},
  modelArt:{width:'100%',aspectRatio:1.8,maxHeight:195,borderRadius:10,marginBottom:4},
});
