import {APP_INITIALIZER, NgModule} from '@angular/core';
import {BrowserModule} from '@angular/platform-browser';
import {CommonModule} from '@angular/common';
import { HttpClientModule, HttpClient, HTTP_INTERCEPTORS } from '@angular/common/http';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { NgInitDirective} from './ng-init.directive';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { WorkoutComponent } from './pages/workout/workout.component';
import { AuthInterceptor } from './core/interceptors/auth.interceptor';

@NgModule({
    imports:[
        BrowserModule,
        CommonModule,
        HttpClientModule,
        FormsModule,
        ReactiveFormsModule,
        NgbModule,
        AppRoutingModule
    ],
    declarations: [
        AppComponent,
        // NgInitDirective,
        DashboardComponent,
        WorkoutComponent
    ],
    // providers: [
    //   {
    //     provide: APP_INITIALIZER,
    //     useFactory: initAppAuthFactory,
    //     deps: [

    //     ],
    //     multi: true
    //   }
    // ],
    providers: [
        {
            provide: HTTP_INTERCEPTORS,
            useClass: AuthInterceptor,
            multi: true
        }
    ],
    bootstrap: [
        AppComponent
    ]
})
export class AppModule { 

}
