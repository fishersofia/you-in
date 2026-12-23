type Frame = {photos:string[], photoPositions?:string[], photoX?:number, quarterTurn?:boolean}
export function drawCard(p: Frame, im: HTMLImageElement | null, page: number, canvas = document.createElement('canvas')) {
  const w=canvas.width=720, h=canvas.height=1000
  const ctx=canvas.getContext('2d')!
  if(im?.naturalWidth) {
    // Rotate the sideways square portrait in the renderer, preserving its source.
    if(p.quarterTurn){
      ctx.translate(0,h)
      ctx.rotate(-Math.PI/2)
      ctx.drawImage(im,0,(w-h)/2,h,h)
      return canvas
    }
    const scale=Math.max(w/im.naturalWidth,h/im.naturalHeight)
    const iw=im.naturalWidth*scale,ih=im.naturalHeight*scale
    const pos=p.photoPositions?.[page]?.split(' ').map(v=>parseFloat(v)/100)
    ctx.drawImage(im,(w-iw)*(pos?.[0]??p.photoX??.5),(h-ih)*(pos?.[1]??.36),iw,ih)
  }
  return canvas
}
