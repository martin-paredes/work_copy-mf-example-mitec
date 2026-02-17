import { HttpClient } from "@angular/common/http";
import { inject } from "@angular/core";
import { ActivatedRoute, RouterStateSnapshot } from "@angular/router";
import { tap } from "rxjs";


// Se mantienen 2 resolvers por compatibilidad
export const userPropertiesResolver = (
  route: ActivatedRoute,
  state: RouterStateSnapshot
) => {

  const _httpClient = inject(HttpClient);

  return _httpClient.get('/assets/json/userProperties.json').pipe(
    tap((userProperties: any) => {
      sessionStorage.setItem('userInfo', JSON.stringify(userProperties))
    })
  );
};
