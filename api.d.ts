import type { QueryKey, UseMutationOptions, UseMutationResult, UseQueryOptions, UseQueryResult } from '@tanstack/react-query';
import type { Block, ChatInput, ChatResponse, District, DistrictDashboard, HealthStatus, Helpline, ListFeaturedSchemesParams, ListHelplinesParams, ListMandiPricesParams, ListSchemesParams, ListServicesParams, LocalService, MandiPrice, Scheme, SchemeDetail, State, Weather } from './api.schemas';
import { customFetch } from '../custom-fetch';
import type { ErrorType, BodyType } from '../custom-fetch';
type AwaitedInput<T> = PromiseLike<T> | T;
type Awaited<O> = O extends AwaitedInput<infer T> ? T : never;
type SecondParameter<T extends (...args: never) => unknown> = Parameters<T>[1];
export declare const getHealthCheckUrl: () => string;
/**
 * @summary Health check
 */
export declare const healthCheck: (options?: RequestInit) => Promise<HealthStatus>;
export declare const getHealthCheckQueryKey: () => readonly ["/api/healthz"];
export declare const getHealthCheckQueryOptions: <TData = Awaited<ReturnType<typeof healthCheck>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof healthCheck>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof healthCheck>>, TError, TData> & {
    queryKey: QueryKey;
};
export type HealthCheckQueryResult = NonNullable<Awaited<ReturnType<typeof healthCheck>>>;
export type HealthCheckQueryError = ErrorType<unknown>;
/**
 * @summary Health check
 */
export declare function useHealthCheck<TData = Awaited<ReturnType<typeof healthCheck>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof healthCheck>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getListStatesUrl: () => string;
/**
 * @summary List all states
 */
export declare const listStates: (options?: RequestInit) => Promise<State[]>;
export declare const getListStatesQueryKey: () => readonly ["/api/states"];
export declare const getListStatesQueryOptions: <TData = Awaited<ReturnType<typeof listStates>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listStates>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof listStates>>, TError, TData> & {
    queryKey: QueryKey;
};
export type ListStatesQueryResult = NonNullable<Awaited<ReturnType<typeof listStates>>>;
export type ListStatesQueryError = ErrorType<unknown>;
/**
 * @summary List all states
 */
export declare function useListStates<TData = Awaited<ReturnType<typeof listStates>>, TError = ErrorType<unknown>>(options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listStates>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getListDistrictsUrl: (stateId: string) => string;
/**
 * @summary List districts for a state
 */
export declare const listDistricts: (stateId: string, options?: RequestInit) => Promise<District[]>;
export declare const getListDistrictsQueryKey: (stateId: string) => readonly [`/api/states/${string}/districts`];
export declare const getListDistrictsQueryOptions: <TData = Awaited<ReturnType<typeof listDistricts>>, TError = ErrorType<unknown>>(stateId: string, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listDistricts>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof listDistricts>>, TError, TData> & {
    queryKey: QueryKey;
};
export type ListDistrictsQueryResult = NonNullable<Awaited<ReturnType<typeof listDistricts>>>;
export type ListDistrictsQueryError = ErrorType<unknown>;
/**
 * @summary List districts for a state
 */
export declare function useListDistricts<TData = Awaited<ReturnType<typeof listDistricts>>, TError = ErrorType<unknown>>(stateId: string, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listDistricts>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getListBlocksUrl: (districtId: string) => string;
/**
 * @summary List blocks/tehsils for a district
 */
export declare const listBlocks: (districtId: string, options?: RequestInit) => Promise<Block[]>;
export declare const getListBlocksQueryKey: (districtId: string) => readonly [`/api/districts/${string}/blocks`];
export declare const getListBlocksQueryOptions: <TData = Awaited<ReturnType<typeof listBlocks>>, TError = ErrorType<unknown>>(districtId: string, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listBlocks>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof listBlocks>>, TError, TData> & {
    queryKey: QueryKey;
};
export type ListBlocksQueryResult = NonNullable<Awaited<ReturnType<typeof listBlocks>>>;
export type ListBlocksQueryError = ErrorType<unknown>;
/**
 * @summary List blocks/tehsils for a district
 */
export declare function useListBlocks<TData = Awaited<ReturnType<typeof listBlocks>>, TError = ErrorType<unknown>>(districtId: string, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listBlocks>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getSendMessageUrl: () => string;
/**
 * @summary Send a chat message to AI
 */
export declare const sendMessage: (chatInput: ChatInput, options?: RequestInit) => Promise<ChatResponse>;
export declare const getSendMessageMutationOptions: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof sendMessage>>, TError, {
        data: BodyType<ChatInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationOptions<Awaited<ReturnType<typeof sendMessage>>, TError, {
    data: BodyType<ChatInput>;
}, TContext>;
export type SendMessageMutationResult = NonNullable<Awaited<ReturnType<typeof sendMessage>>>;
export type SendMessageMutationBody = BodyType<ChatInput>;
export type SendMessageMutationError = ErrorType<unknown>;
/**
* @summary Send a chat message to AI
*/
export declare const useSendMessage: <TError = ErrorType<unknown>, TContext = unknown>(options?: {
    mutation?: UseMutationOptions<Awaited<ReturnType<typeof sendMessage>>, TError, {
        data: BodyType<ChatInput>;
    }, TContext>;
    request?: SecondParameter<typeof customFetch>;
}) => UseMutationResult<Awaited<ReturnType<typeof sendMessage>>, TError, {
    data: BodyType<ChatInput>;
}, TContext>;
export declare const getListSchemesUrl: (params?: ListSchemesParams) => string;
/**
 * @summary List government schemes
 */
export declare const listSchemes: (params?: ListSchemesParams, options?: RequestInit) => Promise<Scheme[]>;
export declare const getListSchemesQueryKey: (params?: ListSchemesParams) => readonly ["/api/schemes", ...ListSchemesParams[]];
export declare const getListSchemesQueryOptions: <TData = Awaited<ReturnType<typeof listSchemes>>, TError = ErrorType<unknown>>(params?: ListSchemesParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listSchemes>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof listSchemes>>, TError, TData> & {
    queryKey: QueryKey;
};
export type ListSchemesQueryResult = NonNullable<Awaited<ReturnType<typeof listSchemes>>>;
export type ListSchemesQueryError = ErrorType<unknown>;
/**
 * @summary List government schemes
 */
export declare function useListSchemes<TData = Awaited<ReturnType<typeof listSchemes>>, TError = ErrorType<unknown>>(params?: ListSchemesParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listSchemes>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getGetSchemeUrl: (schemeId: number) => string;
/**
 * @summary Get scheme details with step-by-step guidance
 */
export declare const getScheme: (schemeId: number, options?: RequestInit) => Promise<SchemeDetail>;
export declare const getGetSchemeQueryKey: (schemeId: number) => readonly [`/api/schemes/${number}`];
export declare const getGetSchemeQueryOptions: <TData = Awaited<ReturnType<typeof getScheme>>, TError = ErrorType<unknown>>(schemeId: number, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getScheme>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getScheme>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetSchemeQueryResult = NonNullable<Awaited<ReturnType<typeof getScheme>>>;
export type GetSchemeQueryError = ErrorType<unknown>;
/**
 * @summary Get scheme details with step-by-step guidance
 */
export declare function useGetScheme<TData = Awaited<ReturnType<typeof getScheme>>, TError = ErrorType<unknown>>(schemeId: number, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getScheme>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getListMandiPricesUrl: (params?: ListMandiPricesParams) => string;
/**
 * @summary Get mandi/market prices
 */
export declare const listMandiPrices: (params?: ListMandiPricesParams, options?: RequestInit) => Promise<MandiPrice[]>;
export declare const getListMandiPricesQueryKey: (params?: ListMandiPricesParams) => readonly ["/api/mandi-prices", ...ListMandiPricesParams[]];
export declare const getListMandiPricesQueryOptions: <TData = Awaited<ReturnType<typeof listMandiPrices>>, TError = ErrorType<unknown>>(params?: ListMandiPricesParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listMandiPrices>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof listMandiPrices>>, TError, TData> & {
    queryKey: QueryKey;
};
export type ListMandiPricesQueryResult = NonNullable<Awaited<ReturnType<typeof listMandiPrices>>>;
export type ListMandiPricesQueryError = ErrorType<unknown>;
/**
 * @summary Get mandi/market prices
 */
export declare function useListMandiPrices<TData = Awaited<ReturnType<typeof listMandiPrices>>, TError = ErrorType<unknown>>(params?: ListMandiPricesParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listMandiPrices>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getGetWeatherUrl: (districtId: string) => string;
/**
 * @summary Get weather for a district
 */
export declare const getWeather: (districtId: string, options?: RequestInit) => Promise<Weather>;
export declare const getGetWeatherQueryKey: (districtId: string) => readonly [`/api/weather/${string}`];
export declare const getGetWeatherQueryOptions: <TData = Awaited<ReturnType<typeof getWeather>>, TError = ErrorType<unknown>>(districtId: string, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getWeather>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getWeather>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetWeatherQueryResult = NonNullable<Awaited<ReturnType<typeof getWeather>>>;
export type GetWeatherQueryError = ErrorType<unknown>;
/**
 * @summary Get weather for a district
 */
export declare function useGetWeather<TData = Awaited<ReturnType<typeof getWeather>>, TError = ErrorType<unknown>>(districtId: string, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getWeather>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getListHelplinesUrl: (params?: ListHelplinesParams) => string;
/**
 * @summary List helpline numbers
 */
export declare const listHelplines: (params?: ListHelplinesParams, options?: RequestInit) => Promise<Helpline[]>;
export declare const getListHelplinesQueryKey: (params?: ListHelplinesParams) => readonly ["/api/helplines", ...ListHelplinesParams[]];
export declare const getListHelplinesQueryOptions: <TData = Awaited<ReturnType<typeof listHelplines>>, TError = ErrorType<unknown>>(params?: ListHelplinesParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listHelplines>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof listHelplines>>, TError, TData> & {
    queryKey: QueryKey;
};
export type ListHelplinesQueryResult = NonNullable<Awaited<ReturnType<typeof listHelplines>>>;
export type ListHelplinesQueryError = ErrorType<unknown>;
/**
 * @summary List helpline numbers
 */
export declare function useListHelplines<TData = Awaited<ReturnType<typeof listHelplines>>, TError = ErrorType<unknown>>(params?: ListHelplinesParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listHelplines>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getListServicesUrl: (params?: ListServicesParams) => string;
/**
 * @summary List local services (hospitals, schools, jobs, news)
 */
export declare const listServices: (params?: ListServicesParams, options?: RequestInit) => Promise<LocalService[]>;
export declare const getListServicesQueryKey: (params?: ListServicesParams) => readonly ["/api/services", ...ListServicesParams[]];
export declare const getListServicesQueryOptions: <TData = Awaited<ReturnType<typeof listServices>>, TError = ErrorType<unknown>>(params?: ListServicesParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listServices>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof listServices>>, TError, TData> & {
    queryKey: QueryKey;
};
export type ListServicesQueryResult = NonNullable<Awaited<ReturnType<typeof listServices>>>;
export type ListServicesQueryError = ErrorType<unknown>;
/**
 * @summary List local services (hospitals, schools, jobs, news)
 */
export declare function useListServices<TData = Awaited<ReturnType<typeof listServices>>, TError = ErrorType<unknown>>(params?: ListServicesParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listServices>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getGetDistrictDashboardUrl: (districtId: string) => string;
/**
 * @summary Get district dashboard summary
 */
export declare const getDistrictDashboard: (districtId: string, options?: RequestInit) => Promise<DistrictDashboard>;
export declare const getGetDistrictDashboardQueryKey: (districtId: string) => readonly [`/api/dashboard/${string}`];
export declare const getGetDistrictDashboardQueryOptions: <TData = Awaited<ReturnType<typeof getDistrictDashboard>>, TError = ErrorType<unknown>>(districtId: string, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getDistrictDashboard>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof getDistrictDashboard>>, TError, TData> & {
    queryKey: QueryKey;
};
export type GetDistrictDashboardQueryResult = NonNullable<Awaited<ReturnType<typeof getDistrictDashboard>>>;
export type GetDistrictDashboardQueryError = ErrorType<unknown>;
/**
 * @summary Get district dashboard summary
 */
export declare function useGetDistrictDashboard<TData = Awaited<ReturnType<typeof getDistrictDashboard>>, TError = ErrorType<unknown>>(districtId: string, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof getDistrictDashboard>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export declare const getListFeaturedSchemesUrl: (params?: ListFeaturedSchemesParams) => string;
/**
 * @summary Get featured/popular schemes for a region
 */
export declare const listFeaturedSchemes: (params?: ListFeaturedSchemesParams, options?: RequestInit) => Promise<Scheme[]>;
export declare const getListFeaturedSchemesQueryKey: (params?: ListFeaturedSchemesParams) => readonly ["/api/featured-schemes", ...ListFeaturedSchemesParams[]];
export declare const getListFeaturedSchemesQueryOptions: <TData = Awaited<ReturnType<typeof listFeaturedSchemes>>, TError = ErrorType<unknown>>(params?: ListFeaturedSchemesParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listFeaturedSchemes>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}) => UseQueryOptions<Awaited<ReturnType<typeof listFeaturedSchemes>>, TError, TData> & {
    queryKey: QueryKey;
};
export type ListFeaturedSchemesQueryResult = NonNullable<Awaited<ReturnType<typeof listFeaturedSchemes>>>;
export type ListFeaturedSchemesQueryError = ErrorType<unknown>;
/**
 * @summary Get featured/popular schemes for a region
 */
export declare function useListFeaturedSchemes<TData = Awaited<ReturnType<typeof listFeaturedSchemes>>, TError = ErrorType<unknown>>(params?: ListFeaturedSchemesParams, options?: {
    query?: UseQueryOptions<Awaited<ReturnType<typeof listFeaturedSchemes>>, TError, TData>;
    request?: SecondParameter<typeof customFetch>;
}): UseQueryResult<TData, TError> & {
    queryKey: QueryKey;
};
export {};
//# sourceMappingURL=api.d.ts.map