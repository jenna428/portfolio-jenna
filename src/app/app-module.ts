import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Layout } from './components/layout/layout';
import { TopBar } from './components/top-bar/top-bar';
import { About } from './components/about/about';
import { Skills } from './components/skills/skills';

@NgModule({
  declarations: [App, Layout, TopBar, About, Skills],
  imports: [BrowserModule, AppRoutingModule],
  providers: [provideBrowserGlobalErrorListeners()],
  bootstrap: [App],
})
export class AppModule {}
