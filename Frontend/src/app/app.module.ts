import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AppComponent } from './app.component';
import { PropertyCardComponent } from './property/property-card/property-card.component';
import { BrowserModule } from '@angular/platform-browser';
import { PropertyListComponent } from './property/property-list/property-list.component';
import { NavBarComponent } from './nav-bar/nav-bar.component';

@NgModule({
  declarations: [AppComponent, PropertyCardComponent,PropertyListComponent,NavBarComponent],
  imports: [BrowserModule],
  bootstrap: [AppComponent],
})
export class AppModule {
  title = 'real-estate-app';
}
