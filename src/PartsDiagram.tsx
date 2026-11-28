import React,{useState} from 'react';
import {View,Image,Text,Pressable,useWindowDimensions,StyleSheet} from 'react-native';
import content from './content.json';
import {art} from './art';
import type {Palette} from './theme';
import {layoutPartMarkers} from './parts-markers.cjs';
type Vehicle=typeof content.PARTS_VEHICLES[number];
export default function PartsDiagram({vehicle,found,activePart,onSelect,palette:C,maxHeight}:{vehicle:Vehicle;found:number[];activePart:number|null;onSelect:(index:number)=>void;palette:Palette;maxHeight:number}){
 const {width}=useWindowDimensions();
 const [availableWidth,setAvailableWidth]=useState(Math.max(1,Math.min(width-76,880)));
 const imageWidth=Math.max(1,Math.min(availableWidth,maxHeight*1.5)),imageHeight=imageWidth/1.5;
 const markers=layoutPartMarkers(vehicle.parts,imageWidth,imageHeight);
 return <View testID="parts-detail-stage" style={{width:'100%',height:imageHeight,alignItems:'center',justifyContent:'center',marginVertical:6}} onLayout={e=>{const w=e.nativeEvent.layout.width;setAvailableWidth(previous=>Math.abs(previous-w)>1?w:previous)}}><View testID="parts-image-frame" style={{width:imageWidth,height:imageHeight}}><Image testID="parts-detail-image" accessibilityLabel={`Detailed ${vehicle.name} diagram with nine numbered parts`} source={art[vehicle.art]} resizeMode="contain" style={{width:'100%',height:'100%'}}/>{markers.filter(m=>m.connected).map(m=><React.Fragment key={`line-${m.index}`}><View pointerEvents="none" style={{position:'absolute',left:(m.x+m.anchorX)/2-Math.hypot(m.x-m.anchorX,m.y-m.anchorY)/2,top:(m.y+m.anchorY)/2,width:Math.hypot(m.x-m.anchorX,m.y-m.anchorY),height:1.5,backgroundColor:C.blue,opacity:.8,transform:[{rotate:`${Math.atan2(m.y-m.anchorY,m.x-m.anchorX)*180/Math.PI}deg`}]}}/><View pointerEvents="none" style={{position:'absolute',left:m.anchorX-2.5,top:m.anchorY-2.5,width:5,height:5,borderRadius:3,backgroundColor:C.blue}}/></React.Fragment>)}{markers.map(m=>{const active=activePart===m.index,done=found.includes(m.index);return <Pressable key={vehicle.parts[m.index].name} accessibilityRole="button" accessibilityLabel={`Part ${m.index+1}, ${vehicle.parts[m.index].name}`} accessibilityState={{selected:active}} onPress={()=>onSelect(m.index)} style={[s.target,{left:m.x,top:m.y}]}><View style={[s.dot,{width:active?32:28,height:active?32:28,backgroundColor:done&&!active?C.preview:C.action,borderColor:active?C.orange:C.card,borderWidth:active?3:1.5}]}><Text style={[s.number,{color:done&&!active?C.teal:C.onAction}]}>{m.index+1}</Text></View></Pressable>})}</View></View>
}
const s=StyleSheet.create({target:{position:'absolute',width:44,height:44,alignItems:'center',justifyContent:'center',transform:[{translateX:-22},{translateY:-22}]},dot:{borderRadius:18,alignItems:'center',justifyContent:'center'},number:{fontSize:12,fontWeight:'900'}});
