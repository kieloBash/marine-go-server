import { Injectable, Logger } from '@nestjs/common';
import axios from 'axios';

@Injectable()
export class NominatimService {
    private readonly baseUrl = process.env.NOMINATIM_BASE_URL!;
    private logger = new Logger(NominatimService.name)

    /**
     * Search cities by name (forward geocoding)
     */
    async searchCity(query: string, countryCodes: string[] = ['PH']): Promise<{
        displayName: string
        latitude: number
        longitude: number
        city: string | null
        state: string | null
        country: string | null

    }[]> {
        try {
            const { data } = await axios.get(`${this.baseUrl}/search`, {
                params: {
                    q: query,
                    format: 'json',
                    addressdetails: 1,
                    limit: 5,
                    countrycodes: countryCodes.join(','), // restrict to PH
                },
                headers: {
                    'User-Agent': process.env.NOMINATIM_EMAIL,
                },
            });

            // map to simple object
            return data.map((item: any) => ({
                displayName: item.display_name,
                latitude: parseFloat(item.lat),
                longitude: parseFloat(item.lon),
                city: item.address.city || item.address.town || item.address.village || null,
                state: item.address.state || null,
                country: item.address.country || null,
            }));
        } catch (err) {
            this.logger.error('Failed to fetch data from Nominatim or No city Found with that name', 500);
            return [];
        }
    }

    /**
     * Reverse geocoding: lat/lng → city
     */
    async reverse(lat: number, lon: number): Promise<any | null> {
        try {
            const { data } = await axios.get(`${this.baseUrl}/reverse`, {
                params: {
                    lat,
                    lon,
                    format: 'json',
                    addressdetails: 1,
                },
                headers: {
                    'User-Agent': process.env.NOMINATIM_EMAIL,
                },
            });

            return {
                city: data.address.city || data.address.town || data.address.village || null,
                state: data.address.state || null,
                country: data.address.country || null,
                latitude: lat,
                longitude: lon,
            };
        } catch (err) {
            this.logger.error('Failed to reverse geocode', 500);
            return null;
        }
    }
}
