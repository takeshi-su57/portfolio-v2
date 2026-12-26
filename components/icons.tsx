import type { SVGProps } from "react";

/* Monogram in the Velocity geometry. On ice it is green with an ember spark, on
   fire molten with a green spark, like the LuckyPlans logo. */
export function BrandMark(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true" {...props}>
      <rect width="40" height="40" rx="9" fill="var(--accent)" />
      <path d="M9 11h15l-1.2 4.6h-5L14.4 29H9.6l3.4-13.4H7.8Z" fill="var(--accent-ink)" />
      <path
        d="M26.4 11h7.2l-1.1 4.4h-5c-1.2 0-1.9.5-2.1 1.3-.2.8.3 1.2 1.3 1.5l2 .6c2.6.8 3.7 2.4 3 5-.8 3.3-3.3 5.2-7 5.2h-4.5l1.1-4.4h4c1.200 0 1.900-.4 2.100-1.300.2-.8-.2-1.200-1.300-1.500l-2-.6c-2.500-.8-3.600-2.500-2.900-5.200.800-3.100 3-5 6.200-5Z"
        fill="var(--accent-ink)"
      />
      <path d="M27 31h6l-3 3h-4Z" className="brand-spark" />
    </svg>
  );
}

export function GitHubIcon({ size = 18, ...props }: SVGProps<SVGSVGElement> & { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2.2c-3.2.7-3.880-1.360-3.880-1.360-.520-1.330-1.280-1.690-1.280-1.690-1.050-.710.080-.700.080-.700 1.160.080 1.770 1.190 1.770 1.190 1.030 1.760 2.700 1.250 3.360.960.100-.750.400-1.250.730-1.540-2.560-.290-5.250-1.280-5.250-5.690 0-1.260.450-2.290 1.190-3.090-.120-.290-.520-1.470.110-3.050 0 0 .970-.310 3.170 1.180a11 11 0 0 1 5.780 0c2.200-1.490 3.170-1.180 3.170-1.180.630 1.580.230 2.760.110 3.050.740.800 1.190 1.830 1.190 3.090 0 4.420-2.690 5.390-5.260 5.680.410.360.780 1.060.780 2.140v3.170c0 .310.210.670.800.560A11.500 11.500 0 0 0 12 .500Z" />
    </svg>
  );
}

export function LinkedInIcon({ size = 18, ...props }: SVGProps<SVGSVGElement> & { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M20.450 20.450h-3.550v-5.570c0-1.330-.030-3.040-1.850-3.040-1.850 0-2.140 1.450-2.140 2.940v5.670H9.350V9h3.410v1.560h.050c.480-.900 1.640-1.850 3.370-1.850 3.600 0 4.270 2.370 4.270 5.460v6.280ZM5.340 7.430a2.060 2.060 0 1 1 0-4.120 2.060 2.060 0 0 1 0 4.120ZM7.120 20.450H3.560V9h3.560v11.450ZM22.220 0H1.770C.790 0 0 .770 0 1.730v20.540C0 23.230.790 24 1.770 24h20.450c.980 0 1.780-.770 1.780-1.730V1.730C24 .770 23.200 0 22.220 0Z" />
    </svg>
  );
}
