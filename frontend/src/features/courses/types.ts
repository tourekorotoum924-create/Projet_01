/** CourseResponse du backend (après conversion snake_case -> camelCase). */
export interface Course {
  id: string
  title: string
  description: string
  category: string
  price: number
  instructorId: string
  active: boolean
  archived?: boolean
  /** produit vendu comme un cours : « bac_bank » pour la banque de sujets de bac */
  product?: string | null
  createdAt: string
}

/** instructorId est ajouté par le serveur à partir du token. */
export interface CreateCourseDto {
  title: string
  description: string
  category: string
  price: number
}

export type UpdateCourseDto = Partial<CreateCourseDto> & Pick<Course, "id">
