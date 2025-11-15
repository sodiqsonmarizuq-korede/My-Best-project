const state =new Map([
  ['Lagos','Lagos State'],
  ['Abia','Abia State'],
  ['OGUN','Ogun State'],
  ['Osun', 'Osun State'],
]);
console.log(state.get('Lagos'));
console.log(state.get('Ogun'));
console.log(state.get('Abia'));
console.log(state.get('Osun'));
console.log(state.keys())