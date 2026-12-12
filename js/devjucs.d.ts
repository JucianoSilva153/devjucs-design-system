export type ThemeName = 'papel' | 'planta';
export interface StackLayer {
  name: string;
  /** Um dos DRAWINGS ou outro traço num plano de 170 × 170 centrado em 0,0. */
  drawing?: string;
}

export declare const motionAllowed: () => boolean;
export declare function theme(next?: ThemeName): ThemeName;
export declare function restoreTheme(): void;
export declare function reveal(root?: ParentNode): () => void;
export declare function scrollProgress(root?: ParentNode): () => void;
export declare function crosshair(area: HTMLElement): () => void;
export declare const DRAWINGS: Readonly<
  Record<'ecra' | 'servicos' | 'circulos' | 'tabela' | 'modulos' | 'generico', string>
>;
export declare function stack(
  element: HTMLElement,
  layers: StackLayer[],
  onSelect?: (index: number) => void,
): { select(index: number): void; toggle(exploded?: boolean): boolean };
