function dnaStrand(dna){
  const pairs = {
    A: 'T',
    T: 'A',
    C: 'G',
    G: 'C'
  };

  return dna.replace(/./g, char => pairs[char]);
}
