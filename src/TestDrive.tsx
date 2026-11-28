import React, {useEffect, useRef, useState} from 'react';
import {AccessibilityInfo, Animated, Image, Platform, Pressable, StyleSheet, Text, View} from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import {art} from './art';
import type {Vehicle} from './catalog.cjs';
import type {Palette} from './theme';

const features = {
  headlights: {label:'Check lights', icon:'sunny-outline', clue:'Check the headlights before you roll.', result:'Headlights help you see the road.'},
  motor: {label:'Check electric power', icon:'battery-charging-outline', clue:'Check the hybrid battery before you roll.', result:'The battery gives the electric motor energy.'},
  cargo: {label:'Check cargo', icon:'briefcase-outline', clue:'Check your bags before you roll.', result:'Bags are tucked into the cargo area.'},
  signal: {label:'Check warning lights', icon:'alert-circle-outline', clue:'Test the warning lights in the garage.', result:'Warning lights help others notice a vehicle on an emergency call.'},
} as const;

function featureFor(vehicle:Vehicle) {
  if (vehicle.category === 'emergency') return features.signal;
  if (vehicle.art === 'hybrid') return features.motor;
  if (vehicle.art === 'suv' || vehicle.art === 'sedan') return features.cargo;
  return features.headlights;
}

export default function TestDrive({vehicle,palette:C,calm}:{vehicle:Vehicle;palette:Palette;calm:boolean}) {
  const [step,setStep] = useState(0);
  const [message,setMessage] = useState('');
  const [width,setWidth] = useState(0);
  const [reducedMotion,setReducedMotion] = useState(false);
  const position = useRef(new Animated.Value(0)).current;
  const feature = featureFor(vehicle);
  const carWidth = Math.min(190,width * .57);
  const travel = Math.max(0,width - carWidth - 30);
  const facesLeft = Boolean(vehicle.fact) && !['car','police','moto'].includes(vehicle.art);
  const start = facesLeft ? {right:0} : {left:0};
  const finish = facesLeft ? {left:8} : {right:8};

  useEffect(() => {
    let active = true;
    AccessibilityInfo.isReduceMotionEnabled().then(value => {
      if (active) setReducedMotion(value);
    }).catch(() => {});
    const subscription = AccessibilityInfo.addEventListener('reduceMotionChanged',setReducedMotion);
    return () => { active = false; subscription.remove(); };
  },[]);

  useEffect(() => {
    const target = step === 3 ? 1 : step === 2 ? .7 : 0;
    if (calm || reducedMotion) {
      position.setValue(target);
      return;
    }
    const animation = Animated.timing(position,{toValue:target,duration:step === 2 ? 700 : 240,useNativeDriver:Platform.OS !== 'web'});
    animation.start();
    return () => animation.stop();
  },[calm,position,reducedMotion,step]);

  const actions = [
    feature,
    {label:'Roll forward',icon:facesLeft?'arrow-back-outline':'arrow-forward-outline'},
    {label:'Brake',icon:'hand-left-outline'},
  ] as const;
  const clues = [feature.clue,'Roll toward the stop sign.','Use the brakes to stop at the sign.'];
  const success = vehicle.art === 'hybrid'
    ? 'Parked! Many hybrids save some energy when they slow down.'
    : 'Parked! The brakes slowed the wheels so you could stop.';

  return <View style={[s.card,{backgroundColor:C.card,borderColor:C.line}]}>
    <Text accessibilityRole="header" style={[s.title,{color:C.ink}]}>Garage test drive</Text>
    <Text style={[s.body,{color:C.soft}]}>{step === 3 ? 'Garage check complete' : `Step ${step + 1} of 3 · ${clues[step]}`}</Text>
    <View onLayout={event=>setWidth(event.nativeEvent.layout.width)} style={[s.track,{backgroundColor:C.hero}]}>
      <View style={s.road} />
      <View style={s.lanes}>{Array.from({length:7},(_,i)=><View key={i} style={s.dash}/>)}</View>
      <View style={[s.stop,finish]}><Text style={s.stopText}>STOP</Text></View>
      <Animated.View style={[s.car,start,{width:carWidth,transform:[{translateX:position.interpolate({inputRange:[0,1],outputRange:[0,facesLeft?-travel:travel]})}]}]}>
        <Image accessible={false} source={art[vehicle.art]} resizeMode="contain" style={s.image}/>
      </Animated.View>
      {step === 1 && <View style={[s.checked,facesLeft?{right:8}:{left:8},{backgroundColor:C.card}]}><Ionicons name={feature.icon} size={20} color={C.teal}/></View>}
    </View>
    <Text role="status" accessibilityLiveRegion="polite" style={[s.body,{color:step===3?C.teal:C.ink}]}>
      {step === 3 ? success : message || 'Tap the control that matches the clue.'}
    </Text>
    <View style={s.actions}>
      {step === 3 ? <Pressable accessibilityRole="button" accessibilityLabel="Play again" onPress={()=>{setMessage('');setStep(0)}} style={[s.button,{backgroundColor:C.action,borderColor:C.action}]}>
        <Ionicons name="refresh-outline" size={18} color={C.onAction}/><Text style={[s.label,{color:C.onAction}]}>Play again</Text>
      </Pressable> : actions.map((action,index)=><Pressable key={action.label} accessibilityRole="button" accessibilityLabel={action.label} onPress={()=>{
        if (index !== step) {
          setMessage(`Try “${actions[step].label}” for this step.`);
          return;
        }
        setMessage(index === 0 ? feature.result : 'You’re at the sign. Time to stop.');
        setStep(step+1);
      }} style={[s.button,{borderColor:C.line,backgroundColor:C.hero}]}>
        <Ionicons name={action.icon} size={18} color={C.ink}/><Text style={[s.label,{color:C.ink}]}>{action.label}</Text>
      </Pressable>)}
    </View>
  </View>;
}

const s = StyleSheet.create({
  card:{padding:16,gap:12,borderWidth:1,borderRadius:22},
  title:{fontSize:20,fontWeight:'800'},
  body:{fontSize:15,lineHeight:22},
  track:{height:122,borderRadius:14,overflow:'hidden'},
  road:{position:'absolute',bottom:0,height:42,width:'100%',backgroundColor:'#35445D'},
  lanes:{position:'absolute',left:0,right:0,bottom:12,flexDirection:'row',justifyContent:'space-around'},
  dash:{width:14,height:2,backgroundColor:'#E5EBF5'},
  stop:{position:'absolute',top:8,backgroundColor:'#A72435',borderRadius:8,padding:6},
  stopText:{color:'#FFFFFF',fontSize:10,fontWeight:'900'},
  car:{position:'absolute',bottom:15,height:100},
  image:{height:'100%',width:'100%'},
  checked:{position:'absolute',top:8,padding:6,borderRadius:20},
  actions:{flexDirection:'row',flexWrap:'wrap',gap:8},
  button:{minHeight:44,padding:9,flexDirection:'row',alignItems:'center',gap:5,borderWidth:1,borderRadius:12},
  label:{fontSize:13,fontWeight:'800'},
});
