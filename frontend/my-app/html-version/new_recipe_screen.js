// Create File reader
const reader = new FileReader();
// get input for file 
const fileInput = document.getElementById("file_input");
// get image container
const img = document.getElementById("recipe_image");

// set image
reader.onload = e => {
  img.src = e.target.result;
}
// change image on file upload
if (fileInput)
{
    fileInput.addEventListener('change', e => {
    const f = e.target.files[0];
    reader.readAsDataURL(f);
    })
}

// get containers for ingredient list objects
var ingredient_button = document.getElementById('add_ingredient');
var ingredient_list = document.getElementById('ingredient_list');

// add new line in the form of html at the end of the container
ingredient_button.addEventListener('click', function() {
    const element ='<li id = "ingredient_list"><input type="number" min="0" step="any" class="ig_input" placeholder = 1 id=ingredient_input> <select id=ingredient_input><option value="none"></option><option value="tsp">Tsp</option><option value="tbsp">Tbsp</option><option value="cups">Cups</option><option value="mL">mL</option><option value="Litre">Litres</option></select> <input type="text" placeholder="Ingredient" class="ig_input" id=ingredient_input></input></li>';
    ingredient_list.insertAdjacentHTML('beforeend', element);
})

// get containers for instruction list objects
var instruction_button = document.getElementById('add_instruction');
var instruction_list = document.getElementById('instruction_list');

// add new line in the form of html at the end of the container
instruction_button.addEventListener('click', function() {
    const element ='<li><input type="text" class="is_input" placeholder="New Step"></li>';
    instruction_list.insertAdjacentHTML('beforeend', element);
})

// get complete button
var complete_button = document.getElementById("complete_button");

// on complete button click gather all information from input fields and return DTO
complete_button.addEventListener('click', function(){
    // get values of name, image, decscription
    var name = document.getElementById("r_name").value;
    var img = document.getElementById("recipe_image").src;
    var description = document.getElementById("description").value;
    // get list of elements containing ingredient elements
    // this returns each part of the ingredient (quantity, measurement, food) as a single flat array
    var ingredients = document.querySelectorAll('[id=ingredient_input]');
    // get the list of element containing instruction information
    // his returns an html collection
    var instructions = document.getElementsByClassName('is_input');
    // set up new array
    var new_instructions = [];
    // iterate to push values to new array
    for(var i = 0; i < instructions.length; i++)
    {
        new_instructions.push(instructions[i].value);
    }
    // set up new array
    var new_ingredients = [];
    // iterate through ingredients array in sets of three since its flat
    for(var i = 0; i < ingredients.length; i+=3)
        {
            // get the quantity, measurement, and food into object
            var temp = {quantity:ingredients[i].value, measurement:ingredients[i+1].value, food:ingredients[i+2].value}
            // push object to array of ingredients
            new_ingredients.push(temp);
        }
    
    // create the return value
    // could just return the right half but for demo sake make new variable to print/return
    const DTO = {name:name, img:img, description:description, ingredients:new_ingredients, instructions:new_instructions,};
    console.log(DTO);
    return DTO;
})