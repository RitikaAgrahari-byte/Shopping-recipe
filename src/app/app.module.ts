import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { HeaderComponent } from './header/header.component';
import { Recipes } from './recipes/recipes';
import { RecipeDetail } from './recipes/recipe-detail/recipe-detail';
import { RecipeItem } from './recipes/recipe-list/recipe-item/recipe-item';
import { RecipeList } from './recipes/recipe-list/recipe-list';
import { ShoppingList } from './shopping-list/shopping-list';
import { ShoppingEdit } from './shopping-list/shopping-edit/shopping-edit';       
import { DropdownDirective } from './shared/dropdown.directive';
import { ShoppingListService } from './shopping-list/shopping-list.service';

@NgModule({
  declarations: [AppComponent, HeaderComponent, Recipes, RecipeDetail, RecipeItem, RecipeList, ShoppingList, ShoppingEdit, DropdownDirective ],
  imports: [BrowserModule],
  providers: [provideBrowserGlobalErrorListeners(), ShoppingListService],
  bootstrap: [AppComponent],
})
export class AppModule {}
