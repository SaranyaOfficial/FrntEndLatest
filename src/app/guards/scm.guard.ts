import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, CanActivateChild, CanLoad, Route, Router, RouterStateSnapshot, UrlSegment, UrlTree } from '@angular/router';
import { Observable } from 'rxjs';
import { AuthService } from '../modules/auth/auth.service';
import { Roles } from '../shared/roles/rolesVar';


@Injectable({
  providedIn: 'root'
})
export class SCMGuard implements CanActivate, CanActivateChild, CanLoad {
  public roleEnum = Roles;
  
  /**
   *
   */
  constructor( private authService: AuthService,
    private router: Router) {
    
  }
  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree {
      return this.guardLogic();
  }
  canActivateChild(
    childRoute: ActivatedRouteSnapshot,
    state: RouterStateSnapshot): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree {
      return this.guardLogic();
  }
  canLoad(
    route: Route,
    segments: UrlSegment[]): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree {
      return this.guardLogic();
  }
  guardLogic(): boolean {
    const authData = this.authService.getAuthFromLocalStorage();
    const userRole = this.authService.getUserFromLocalStorage();

    if (![this.roleEnum.serviceManager].includes(userRole?.data?.roles[0])) {
      return true;
    }

    this.router.navigate(["/dashboard"]);
    return false;
  }
}
