import axios from 'axios';
import * as Sentry from '@sentry/tanstackstart-react';
import type { AxiosError, AxiosInstance, AxiosRequestConfig } from 'axios';
import { environmentServer } from '@/config/env.server';

export class ApiError extends Error {
	public code: string;

	constructor(code: string, message?: string) {
		super(message);
		this.code = code;
	}
}

class HttpClient {
	private _api: AxiosInstance;

	constructor() {
		this._api = axios.create({
			baseURL: environmentServer.BASE_URL,
			timeout: 180000,
			headers: {
				Accept: 'application/json',
				'Content-Type': 'application/json'
			}
		});
	}

	/**
	 * GET Request
	 * @param url Endpoint URL
	 * @param config Optional Axios config
	 * @returns Promise<T>
	 */
	public async get<T>(url: string, config?: AxiosRequestConfig): Promise<T> {
		try {
			const response = await this._api.get<T>(url, config);
			return response.data;
		} catch (e) {
			const error = e as AxiosError;
			throw this._handleError(error);
		}
	}

	/**
	 * POST Request
	 * @param url Endpoint URL
	 * @param data Request body
	 * @param config Optional Axios config
	 * @returns Promise<T>
	 */
	public async post<T, K>(url: string, data?: T, config?: AxiosRequestConfig): Promise<K> {
		try {
			const response = await this._api.post<K>(url, data, config);
			return response.data;
		} catch (e) {
			const error = e as AxiosError;
			throw this._handleError(error);
		}
	}

	/**
	 * PATCH Request
	 * @param url Endpoint URL
	 * @param data Request body
	 * @param config Optional Axios config
	 * @returns Promise<T>
	 */
	public async patch<T, K>(url: string, data: T, config?: AxiosRequestConfig): Promise<K> {
		try {
			const response = await this._api.patch<K>(url, data, config);
			return response.data;
		} catch (e) {
			const error = e as AxiosError;
			throw this._handleError(error);
		}
	}

	/**
	 * PUT Request
	 * @param url Endpoint URL
	 * @param data Request body
	 * @param config Optional Axios config
	 * @returns Promise<T>
	 */
	public async put<T, K>(url: string, data?: T, config?: AxiosRequestConfig): Promise<K> {
		try {
			const response = await this._api.put<K>(url, data, config);
			return response.data;
		} catch (e) {
			const error = e as AxiosError;
			throw this._handleError(error);
		}
	}

	/**
	 * DELETE Request
	 * @param url Endpoint URL
	 * @param config Optional Axios config
	 * @returns Promise<T>
	 */
	public async delete<T>(url: string, config?: AxiosRequestConfig): Promise<T> {
		try {
			const response = await this._api.delete<T>(url, config);
			return response.data;
		} catch (e) {
			const error = e as AxiosError;
			throw this._handleError(error);
		}
	}

	/**
	 * Set Authorization Token
	 * @param token
	 */
	public setAuthToken(token: string) {
		this._api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
	}

	/**
	 * Handle Error
	 * @param error
	 * @returns
	 */
	private _handleError(error: AxiosError): Error {
		if (axios.isAxiosError(error)) {
			const data = error.response?.data as { code?: string; message?: string };
			const message = data.message || error.message;
			const code = data.code || error.code || 'Unknown';
			Sentry.captureException(error);
			return new ApiError(code, message);
		}
		Sentry.captureException(error);
		return new ApiError('Unknown', 'Unknown error occurred');
	}
}

export const httpClient = new HttpClient();
