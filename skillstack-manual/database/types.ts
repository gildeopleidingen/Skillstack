
import type { ColumnType, Generated } from "kysely";
import type {
  AssignmentType,
  QuestNodeType,
} from "./enums";

type UUID = string;

type Timestamp = ColumnType<
  Date,
  Date | string | undefined,
  Date | string
>;

type Nullable<T> = T | null;

export interface UserTable {
  github_id: number;
  username: string;
  full_name: string;
  email: string;
  avatar_url: string;
  company: Nullable<string>;
  location: Nullable<string>;
  createdAt: Timestamp;
}

export interface UserTechSelectionTable {
  user_github_id: number;
  tech_slug: string;
}

export interface TechTable {
  slug: string;
  name: string;
}

export interface AssignmentTable {
  uuid: UUID;
  title: string;
  slug: string;
  description: string;
  icon: string;
  assignment_type: AssignmentType;
  tech_slug: Nullable<string>;
  version: Generated<number>;
}

export interface AssignmentTestTable {
  uuid: UUID;
  assignment_uuid: UUID;
  name: string;
  code: string;
}

export interface SubmissionTable {
  uuid: UUID;
  user_id: number;
  assignment_uuid: UUID;
  submitted_code: string;
  completed_at: ColumnType<
    Date | null,
    Date | string | null,
    Date | string | null
  >;
  result: Nullable<string>;
  score: Nullable<number>;
}

export interface QuestTable {
  uuid: UUID;
  name: string;
  slug: string;
}

export interface QuestNodeTable {
  uuid: UUID;
  quest_uuid: UUID;
  parent_uuid: Nullable<UUID>;
  position: number;
  node_type: QuestNodeType;
  title: string;
  assignment_uuid: Nullable<UUID>;
}

export interface TrackTable {
  uuid: UUID;
  order: number;
  name: string;
  quest_uuid: UUID;
}

export interface PathTable {
  uuid: UUID;
  order: number;
  track_uuid: UUID;
  assignment_uuid: UUID;
}

export interface QuestTechTable {
  A: UUID;
  B: string;
}

export interface DB {
  user: UserTable;
  UserTechSelection: UserTechSelectionTable;
  tech: TechTable;
  assignment: AssignmentTable;
  assignment_test: AssignmentTestTable;
  submission: SubmissionTable;
  quest: QuestTable;
  quest_node: QuestNodeTable;
  track: TrackTable;
  path: PathTable;
  _QuestTech: QuestTechTable;
}

