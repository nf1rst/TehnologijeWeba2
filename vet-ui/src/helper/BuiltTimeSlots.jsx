export function BuildTimeSlots(startHour=8, endHour=20){
    const slotCount = (endHour-startHour)*2
    
    return Array.from({ length: slotCount }, (_, i) => {
    const hours = startHour + Math.floor(i / 2);
    const minutes = i % 2 === 0 ? '00' : '30';
    return `${String(hours).padStart(2, '0')}:${minutes}`;
  });
}