var twoSum = function(nums, target) {
 
  var global=[];
  
  for(let i =0; i<nums.length; i++ ){
    
  
  for(let sisas= 0; sisas < nums.length; sisas++){

    if( i !== sisas && nums[i] + nums[sisas] === target){
      global=[ sisas, i];
    }
  } 

}
    return global
 
};