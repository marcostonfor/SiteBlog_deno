type Contenido =
  | Node
  | string
  | HTMLElement
  | DocumentFragment
  | Promise<string>
  | []
  | (() => string | HTMLElement | DocumentFragment | Promise<string> | Node | []);


type ContenidoParam = Contenido | Contenido[];

type Tag = HTMLElement | DocumentFragment;

type Hatributs =
  | Record<string, string>
  | string
  | (() => Record<string, string> | string);

export type { Contenido, ContenidoParam, Tag, Hatributs };