// Reserve separate touch cells while keeping a connector to each exact image point.
function layoutPartMarkers(parts,width,height){
 let columns=Math.max(1,Math.floor(width/46)),rows=Math.max(1,Math.floor(height/46));
 if(columns*rows<parts.length){columns=Math.max(1,Math.ceil(Math.sqrt(parts.length*width/Math.max(1,height))));rows=Math.ceil(parts.length/columns)}
 const cells=[];for(let row=0;row<rows;row++)for(let col=0;col<columns;col++)cells.push({x:(col+.5)*width/columns,y:(row+.5)*height/rows});
 return parts.map((part,index)=>{const anchorX=part.x/100*width,anchorY=part.y/100*height;let nearest=0;for(let i=1;i<cells.length;i++)if((cells[i].x-anchorX)**2+(cells[i].y-anchorY)**2<(cells[nearest].x-anchorX)**2+(cells[nearest].y-anchorY)**2)nearest=i;const point=cells.splice(nearest,1)[0]||{x:anchorX,y:anchorY};return {index,anchorX,anchorY,...point,connected:Math.hypot(point.x-anchorX,point.y-anchorY)>13}})
}
module.exports={layoutPartMarkers};
