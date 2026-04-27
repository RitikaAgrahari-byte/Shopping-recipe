
import { EventEmitter, Injectable } from '@angular/core';
import {Recipe} from './recipe.model';
import { Ingredient } from '../shared/ingredient.model';
import { ShoppingListService } from '../shopping-list/shopping-list.service';

@Injectable()
export class RecipeService {
    recipeSelected = new EventEmitter<Recipe>();
    private recipes: Recipe[] = [
        new Recipe("A test recipe", "This is simply a test", "https://www.allrecipes.com/thmb/O_Qq8lJlDu6hnP79HbGZG6iSXic=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/231081-best-hummus-Kims-Cooking-Now-4x3-bd156df1f0ad426a9512265152ee8b00.jpg", [new Ingredient("Jelly", 1), new Ingredient("French Fries", 20)]), 
      ];
    
      constructor(private shoppingListService: ShoppingListService){}
      getRecipes(){
        return this.recipes.slice();
      }

      addIngredientsToShoppingList(ingredients: Ingredient[]){
        this.shoppingListService.addIngredients(ingredients);
      }
}