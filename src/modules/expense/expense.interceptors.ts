import { ArkosNextFunction, ArkosRequest, ArkosResponse } from "arkos";
import expensePolicy from "./expense.policy";

export const beforeCreateOne = [
  (req: ArkosRequest, _: ArkosResponse, next: ArkosNextFunction) => {
    req.body = {
      ...req.body,
      user: {
        id: req.user!.id,
      },
    };

    next();
  },
];

export const afterCreateOne = [];

export const onCreateOneError = [];

export const beforeFindOne = [
  async (req: ArkosRequest, _: ArkosResponse, next: ArkosNextFunction) => {
    if (!(await expensePolicy.canViewAny(req.user)))
      req.query = {
        userId: req.user!.id,
      };

    next();
  },
];

export const afterFindOne = [];

export const onFindOneError = [];

export const beforeFindMany = [
  async (req: ArkosRequest, _: ArkosResponse, next: ArkosNextFunction) => {
    if (!(await expensePolicy.canViewAny(req.user)))
      req.query = {
        userId: req.user!.id,
      };

    next();
  },
];

export const afterFindMany = [];

export const onFindManyError = [];

export const beforeUpdateOne = [];

export const afterUpdateOne = [
  async (req: ArkosRequest, _: ArkosResponse, next: ArkosNextFunction) => {
    if (!(await expensePolicy.canUpdateAny(req.user)))
      req.query = {
        userId: req.user!.id,
      };

    next();
  },
];

export const onUpdateOneError = [];

export const beforeDeleteOne = [
  async (req: ArkosRequest, _: ArkosResponse, next: ArkosNextFunction) => {
    if (!(await expensePolicy.canDeleteAny(req.user)))
      req.query = {
        userId: req.user!.id,
      };

    next();
  },
];

export const afterDeleteOne = [];

export const onDeleteOneError = [];

export const beforeCreateMany = [];

export const afterCreateMany = [];

export const onCreateManyError = [];

export const beforeUpdateMany = [];

export const afterUpdateMany = [];

export const onUpdateManyError = [];

export const beforeDeleteMany = [];

export const afterDeleteMany = [];

export const onDeleteManyError = [];
